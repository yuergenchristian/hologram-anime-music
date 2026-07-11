const basePath = import.meta.env.BASE_URL;

export const tracks = [
	{
		id: "hu-tao",
		number: "01",
		artist: "Hu Tao",
		alias: "Hu Tao.exe",
		title: "Ghost Flame Signal",
		description: "Fire ghost rhythm with red glitch energy.",
		symbol: "胡",
		accent: "#ff4b4b",
		glow: "rgba(255, 75, 75, 0.55)",
		image: `${basePath}assets/images/characters/hu-tao.png`,
		audio: `${basePath}assets/music/hu-tao-theme.mp3`
	},
	{
		id: "nahida",
		number: "02",
		artist: "Nahida",
		alias: "Nahida.sys",
		title: "Digital Forest Pulse",
		description: "Digital nature pulse with green dream signals.",
		symbol: "纳",
		accent: "#8cff5f",
		glow: "rgba(140, 255, 95, 0.55)",
		image: `${basePath}assets/images/characters/nahida.png`,
		audio: `${basePath}assets/music/nahida-theme.mp3`
	},
	{
		id: "furina",
		number: "03",
		artist: "Furina",
		alias: "Furina.wave",
		title: "Aqua Stage Protocol",
		description: "Blue stage performance with water DJ energy.",
		symbol: "水",
		accent: "#45c9ff",
		glow: "rgba(69, 201, 255, 0.55)",
		image: `${basePath}assets/images/characters/furina.png`,
		audio: `${basePath}assets/music/furina-theme.mp3`
	},
	{
		id: "citlali",
		number: "04",
		artist: "Citlali",
		alias: "Citlali.dream",
		title: "Starlit Sleep Channel",
		description: "Purple dream frequency with sleepy starlight.",
		symbol: "星",
		accent: "#b783ff",
		glow: "rgba(183, 131, 255, 0.55)",
		image: `${basePath}assets/images/characters/citlali.png`,
		audio: `${basePath}assets/music/citlali-theme.mp3`
	}
];