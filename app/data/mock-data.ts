export const mockData = {
  user: {
    name: "NIKITIN",
    avatar: "https://i.pravatar.cc/48?img=12",
  },

  featuredGame: {
    title: "Valorant",
    description:
      "Valorant is a multiplayer computer game developed and published by Riot Games. Valorant is Riot Games' first first-person shooter game.",
    image:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80",
    tags: ["FPS", "Tactical"],
    reviewCount: 53,
    reviewers: [
      "https://i.pravatar.cc/32?img=1",
      "https://i.pravatar.cc/32?img=2",
      "https://i.pravatar.cc/32?img=3",
    ],
  },

  rightPanelGames: [
    {
      id: "1",
      title: "Unravel 2",
      subtitle: "Standard Edition + Starter Pass",
      image:
        "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=100&q=80",
    },
    {
      id: "2",
      title: "Subway Surf",
      subtitle: undefined,
      image:
        "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=100&q=80",
    },
    {
      id: "3",
      title: "Red Dead Redemption 3",
      subtitle: "Premium Pack",
      image:
        "https://images.unsplash.com/photo-1552820728-8b83bb6b2b28?w=100&q=80",
    },
  ],

  friends: [
    {
      id: "1",
      name: "Alex",
      avatar: "https://i.pravatar.cc/40?img=3",
      status: "online" as const,
    },
    {
      id: "2",
      name: "Maria",
      avatar: "https://i.pravatar.cc/40?img=5",
      status: "in-game" as const,
      statusLabel: "In Game",
    },
    {
      id: "3",
      name: "John",
      avatar: "https://i.pravatar.cc/40?img=8",
      status: "online" as const,
    },
    {
      id: "4",
      name: "Sara",
      avatar: "https://i.pravatar.cc/40?img=9",
      status: "offline" as const,
    },
    {
      id: "5",
      name: "Mike",
      avatar: "https://i.pravatar.cc/40?img=11",
      status: "online" as const,
    },
    {
      id: "6",
      name: "Luna",
      avatar: "https://i.pravatar.cc/40?img=16",
      status: "in-game" as const,
    },
    {
      id: "7",
      name: "Jake",
      avatar: "https://i.pravatar.cc/40?img=14",
      status: "offline" as const,
    },
  ],

  newGames: [
    {
      id: "1",
      title: "Uncharted 4",
      description:
        "Is the sequel to Uncharted 3: Drake's Deception and the final installment of Nathan Drake's adventures.",
      image:
        "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400&q=80",
      size: "large" as const,
    },
    {
      id: "2",
      title: "Dishonored : Standard Edition",
      image:
        "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&q=80",
      size: "medium" as const,
    },
    {
      id: "3",
      title: "Elden Ring",
      image:
        "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=400&q=80",
      size: "medium" as const,
    },
  ],

  statistic: {
    totalHours: "12,340h",
    games: [
      {
        image:
          "https://images.unsplash.com/photo-1542751110-97427bbecf20?w=60&q=80",
        hours: "2,340h",
      },
      {
        image:
          "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=60&q=80",
        hours: "5,420h",
      },
      {
        image:
          "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=60&q=80",
        hours: "4,580h",
      },
    ],
  },

  lastDownload: {
    title: "FIFA 23",
    genre: "Sports simulator",
    image:
      "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=100&q=80",
    downloadedMb: 265,
    totalMb: 1230,
    timeRemaining: "1 hour 23 min.",
  },
};
