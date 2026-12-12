#!/bin/bash
# scripts/setup-server.sh
# Initial server setup script for Ubuntu 24.04 on Hostinger VPS KVM 4

set -e

if [ "$EUID" -ne 0 ]; then
  echo "Please run as root"
  exit 1
fi

echo "🚀 Starting server setup for RH Hera..."

# 1. Update system packages
echo "📦 Updating system packages..."
apt update && apt upgrade -y

# 2. Set Timezone to America/Mexico_City
echo "🕒 Setting timezone to America/Mexico_City..."
timedatectl set-timezone America/Mexico_City

# 3. Create Swap File (4GB for 16GB RAM VPS)
if [ ! -f /swapfile ]; then
    echo "💽 Creating 4GB swap file..."
    fallocate -l 4G /swapfile
    chmod 600 /swapfile
    mkswap /swapfile
    swapon /swapfile
    echo '/swapfile none swap sw 0 0' >> /etc/fstab
    # Optimize swappiness for database server
    sysctl vm.swappiness=10
    echo 'vm.swappiness=10' >> /etc/sysctl.conf
else
    echo "✅ Swap file already exists."
fi

# 4. Install Docker and Docker Compose
echo "🐳 Installing Docker..."
apt-get install -y ca-certificates curl gnupg
install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | gpg --dearmor -o /etc/apt/keyrings/docker.gpg
chmod a+r /etc/apt/keyrings/docker.gpg

echo \
  "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu \
  $(. /etc/os-release && echo "$VERSION_CODENAME") stable" | \
  tee /etc/apt/sources.list.d/docker.list > /dev/null

apt update
apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin

# 5. Configure Firewall (UFW)
echo "🛡️ Configuring UFW firewall..."
apt install -y ufw
ufw default deny incoming
ufw default allow outgoing
ufw allow ssh
ufw allow http
ufw allow https
ufw --force enable

# 6. Install and configure fail2ban
echo "🛑 Installing fail2ban..."
apt install -y fail2ban
systemctl enable fail2ban
systemctl start fail2ban

# 7. Install Certbot
echo "🔐 Installing Certbot..."
apt install -y certbot

echo "✅ Server setup completed successfully! Please configure your DNS and run deploy.sh."
