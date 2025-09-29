// config.js - KONFIGURASI WEBSITE
const CONFIG = {
    // ==================== INFORMASI SERVER ====================
    SERVER: {
        NAME: "Zezzy",
        IP: "play.zezzycraft",
        PORT: "25565",
        VERSION: "1.20.1",
        DESCRIPTION: "The ultimate Minecraft survival experience with custom plugins and features",
        MOTD: "Welcome to ZezzyCraft - The Best Survival Experience!",
        
        // Spesifikasi Server
        SPECS: {
            RAM: "16GB DDR8",
            CPU: "Intel Xeon E5-2680",
            LOCATION: "Singapore",
            UPTIME: "99.9%"
        },
        
        // Fitur Server
        FEATURES: [
            "Survival Multiplayer",
            "Land Protection System",
            "Economy with Player Shops", 
            "Custom Enchants",
            "Monthly Events",
            "Friendly Community",
            "Anti-Cheat Protection",
            "Daily Rewards"
        ]
    },

    // ==================== INFORMASI KONTAK & SOSIAL MEDIA ====================
    CONTACT: {
        DISCORD: "https://discord.gg/zezzycraft",
        YOUTUBE: "https://youtube.com/c/ZezzyCraft",
        TWITTER: "https://twitter.com/zezzycraft",
        INSTAGRAM: "https://instagram.com/zezzycraft",
        EMAIL: "support@zezzycraft.net",
        WEBSITE: "https://zezzycraft.net"
    },

    // ==================== STORE & PAKET RANK ====================
        // ==================== PAYMENT GATEWAY ====================
    PAYMENT: {
        // Pilih salah satu payment gateway yang aktif
        WHATSAPP: {
            enabled: true,
            phone: "+6285182015453",
            message: "Halo, saya ingin membeli {package} seharga ${price}",
            instructions: "Kami akan membalas pesan Anda dalam 5 menit"
        },
        TELEGRAM_BOT: {
            enabled: true,
            bot_username: "@ZezzyCraftBot",
            start_command: "/start",
            instructions: "Gunakan bot Telegram kami untuk pembayaran otomatis"
        },
        EMAIL: {
            enabled: true,
            email: "akunservermc6@gmail.com",
            subject: "Pembelian {package} - {username}",
            instructions: "Kirim email dengan detail pembelian Anda"
        }
    },
    
    STORE: {
        CURRENCY: "USD",
        
        // Paket Rank
        RANK_PACKAGES: [
            {
                id: "vp",
                name: "VP Rank",
                price: 5.9,
                originalPrice: 9.9,
                featured: false,
                description: "Perfect for players who want extra features",
                features: [
                    "VIP Prefix in-game",
                    "Access to /fly command", 
                    "3 Additional homes",
                    "Colorful chat formatting",
                    "VIP Kit weekly",
                    "Priority teleport"
                ],
                color: "vip"
            },
            {
                id: "mvp",
                name: "MVP Rank",
                price: 14.99,
                originalPrice: 24.99,
                featured: true,
                description: "Most popular choice with great benefits",
                features: [
                    "All VIP Features",
                    "MVP Prefix in-game", 
                    "10 Additional homes",
                    "Nickname command",
                    "MVP Exclusive Kit",
                    "Priority Support",
                    "Custom join message"
                ],
                color: "mvp"
            },
            {
                id: "legend",
                name: "Legend Rank",
                price: 29.99,
                originalPrice: 49.99,
                featured: false,
                description: "Ultimate experience for dedicated players",
                features: [
                    "All MVP Features",
                    "Legend Prefix in-game",
                    "Unlimited homes", 
                    "Legend Exclusive Kit",
                    "Custom particles",
                    "Beta feature access",
                    "Staff support priority"
                ],
                color: "legend"
            }
        ],

        // Paket Currency
        CURRENCY_PACKAGES: [
            {
                amount: 1000,
                price: 2.99,
                bonus: 0
            },
            {
                amount: 5000, 
                price: 12.99,
                bonus: 500
            },
            {
                amount: 10000,
                price: 24.99,
                bonus: 1500
            }
        ]
    },

    // ==================== EVENT & KOMPETISI ====================
    EVENTS: {
        UPCOMING: [
            {
                id: "build-comp",
                name: "Monthly Build Competition",
                date: "December 15, 2024",
                time: "18:00 UTC",
                featured: true,
                description: "Showcase your building skills in our monthly themed build competition! This month's theme: Winter Wonderland.",
                prizes: [
                    "1st Place: Legend Rank + 10,000 coins",
                    "2nd Place: MVP Rank + 5,000 coins", 
                    "3rd Place: VIP Rank + 2,000 coins"
                ],
                participants: 47,
                maxParticipants: 100
            },
            {
                id: "pvp-tournament",
                name: "PvP Tournament", 
                date: "December 20, 2024",
                time: "19:00 UTC",
                featured: false,
                description: "Test your combat skills in our weekly PvP tournament. Single elimination bracket with custom arenas.",
                prizes: [
                    "1st Place: 8,000 coins + Exclusive Sword",
                    "2nd Place: 4,000 coins",
                    "3rd Place: 2,000 coins"
                ],
                participants: 32,
                maxParticipants: 64
            }
        ],
        
        ONGOING: [
            {
                id: "christmas",
                name: "Christmas Giveaway",
                endDate: "December 31, 2024",
                description: "Daily login rewards and special Christmas-themed activities! Complete quests to earn exclusive rewards.",
                progress: 65
            }
        ]
    },

    // ==================== ATURAN SERVER ====================
    RULES: {
        GENERAL: [
            "No hacking, cheating, or exploiting glitches",
            "Respect all players and staff members",
            "No inappropriate language or behavior",
            "English only in public chat channels",
            "No advertising other servers"
        ],
        GAMEPLAY: [
            "No griefing - respect other players' builds",
            "Land claims must be respected",
            "No spam in chat or commands",
            "Follow staff instructions immediately",
            "No AFK pooling allowed"
        ]
    },

    // ==================== TEKS & KONTEN ====================
    TEXT: {
        // Hero Section
        HERO: {
            TITLE: "Welcome to <span class='highlight'>ZezzyCraft</span>",
            DESCRIPTION: "Experience the most advanced Minecraft survival server with custom plugins, amazing events, and a friendly community of thousands of players!",
            BUTTONS: {
                PRIMARY: "Visit Store",
                SECONDARY: "Learn More" 
            }
        },

        // About Section
        ABOUT: {
            TITLE: "Why Choose ZezzyCraft?",
            FEATURES: [
                {
                    icon: "fas fa-shield-alt",
                    title: "Anti-Grief Protection",
                    description: "Your builds are completely safe with our advanced land protection system"
                },
                {
                    icon: "fas fa-rocket", 
                    title: "High Performance",
                    description: "99.9% uptime with dedicated enterprise-grade server hardware"
                },
                {
                    icon: "fas fa-users",
                    title: "Active Community", 
                    description: "Join thousands of friendly players in our amazing community"
                },
                {
                    icon: "fas fa-gem",
                    title: "Custom Features",
                    description: "Unique plugins and features you won't find anywhere else"
                }
            ]
        },

        // Stats
        STATS: {
            PLAYERS: 5000,
            UPTIME: 99,
            PLUGINS: 50,
            HOURS: 24
        },

        // Footer
        FOOTER: {
            COPYRIGHT: "Created by Zezzy4Rever",
            DESCRIPTION: "The ultimate Minecraft survival experience with custom features and an amazing community."
        }
    },

    // ==================== KONFIGURASI API ====================
    API: {
        SERVER_STATUS_URL: "https://api.mcstatus.io/v2/status/java/",
        UPDATE_INTERVAL: 30000, // 30 detik
        TIMEOUT: 10000
    },

    // ==================== TEMA & Warna ====================
    THEME: {
        COLORS: {
            PRIMARY: "#6a11cb",
            SECONDARY: "#2575fc", 
            ACCENT: "#00ff88",
            DARK: "#1a1a2e",
            LIGHT: "#f0f0f0"
        },
        GRADIENTS: {
            MAIN: "linear-gradient(135deg, #6a11cb, #2575fc)",
            ACCENT: "linear-gradient(135deg, #00ff88, #00cc6a)"
        }
    }
};