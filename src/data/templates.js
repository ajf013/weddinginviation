import floral1 from '../assets/floral-bg.png'; // Pink
import floral2 from '../assets/floral-bg-2.png'; // Red
import floral3 from '../assets/floral-bg-3.png'; // Peach
import floral4 from '../assets/floral-bg-4.png'; // Gold
import coupleIllustration from '../assets/couple-illustration.png';
import backPattern from '../assets/back-pattern.png';

export const templates = [
    {
        id: 1,
        name: "Blush Floral",
        preview: floral1,
        textColor: "#db2777", // pink-600
        accentColor: "#be185d", // pink-700
        illustration: coupleIllustration,
        backPattern: backPattern,
        defaultText: {
            en: {
                frontTitle: "Wedding Invitation",
                title: "Wedding Invitation",
                groom: "Arjun",
                bride: "Sneha",
                date: "20.10.2024",
                venue: "GRT Grand Convention Centre,\nChennai",
                groomParents: "Mr. P. Sengodan & Mrs. S. Valarmathi",
                brideParents: "Mr. K. Krishnan & Mrs. K. Sambooranam",
                inviteLine: "cordially invite you to celebrate the wedding of their children",
                mapUrl: "https://maps.google.com"
            },
            ta: {
                frontTitle: "திருமண அழைப்பிதழ்",
                title: "திருமண அழைப்பிதழ்",
                groom: "அர்ஜுன்",
                bride: "சினேகா",
                date: "20.10.2024",
                venue: "GRT கிராண்ட் கன்வென்ஷன் சென்டர்,\nசென்னை",
                groomParents: "திரு. பி. செங்கோடன் & திருமதி. எஸ். வளர்மதி",
                brideParents: "திரு. கே. கிருஷ்ணன் & திருமதி. கே. சம்பூர்ணம்",
                inviteLine: "தங்கள் குழந்தைகளின் திருமணத்திற்கு உங்களை அன்புடன் அழைக்கிறோம்",
                mapUrl: "https://maps.google.com"
            }
        }
    },
    {
        id: 2,
        name: "Royal Red",
        preview: floral2,
        textColor: "#b91c1c", // red-700
        accentColor: "#991b1b", // red-800
        illustration: coupleIllustration,
        backPattern: backPattern,
        defaultText: {
            en: {
                frontTitle: "Wedding Invitation",
                title: "Wedding Invitation",
                groom: "Vikram",
                bride: "Priya",
                date: "25.11.2024",
                venue: "Mayor Ramanathan Chettiar Hall,\nChennai",
                groomParents: "Mr. & Mrs. Raman",
                brideParents: "Mr. & Mrs. Krishnan",
                inviteLine: "cordially invite you to celebrate the wedding of their children",
                mapUrl: "https://maps.google.com"
            },
            ta: {
                frontTitle: "திருமண அழைப்பிதழ்",
                title: "திருமண அழைப்பிதழ்",
                groom: "விக்ரம்",
                bride: "பிரியா",
                date: "25.11.2024",
                venue: "மேயர் ராமநாதன் செட்டியார் ஹால்,\nசென்னை",
                groomParents: "திரு. & திருமதி. ராமன்",
                brideParents: "திரு. & திருமதி. கிருஷ்ணன்",
                inviteLine: "தங்கள் குழந்தைகளின் திருமணத்திற்கு உங்களை அன்புடன் அழைக்கிறோம்",
                mapUrl: "https://maps.google.com"
            }
        }
    },
    {
        id: 3,
        name: "Emerald Green",
        preview: floral3,
        textColor: "#047857", // emerald-700
        accentColor: "#065f46", // emerald-800
        filter: "hue-rotate(240deg)",
        illustration: coupleIllustration,
        backPattern: backPattern,
        defaultText: {
            en: {
                frontTitle: "Wedding Celebration",
                title: "Wedding Celebration",
                groom: "Karthik",
                bride: "Divya",
                date: "14.02.2025",
                venue: "Le Royal Méridien,\nChennai",
                groomParents: "Mr. & Mrs. Kumar",
                brideParents: "Mr. & Mrs. Raj",
                inviteLine: "request the honor of your presence at the marriage of their children",
                mapUrl: "https://maps.google.com"
            },
            ta: {
                frontTitle: "திருமண விழா",
                title: "திருமண விழா",
                groom: "கார்த்திக்",
                bride: "திவ்யா",
                date: "14.02.2025",
                venue: "Le ராயல் மெரிடியன்,\nசென்னை",
                groomParents: "திரு. & திருமதி. குமார்",
                brideParents: "திரு. & திருமதி. ராஜ்",
                inviteLine: "தங்கள் குழந்தைகளின் திருமணத்திற்கு உங்களை அன்புடன் அழைக்கிறோம்",
                mapUrl: "https://maps.google.com"
            }
        }
    },
    {
        id: 4,
        name: "Royal Blue",
        preview: floral1,
        textColor: "#1e3a8a", // blue-900
        accentColor: "#1e40af", // blue-800
        filter: "hue-rotate(180deg)",
        illustration: coupleIllustration,
        backPattern: backPattern,
        defaultText: {
            en: {
                frontTitle: "Wedding Invitation",
                title: "Wedding Invitation",
                groom: "Rohan",
                bride: "Ananya",
                date: "05.12.2024",
                venue: "ITC Grand Chola,\nChennai",
                groomParents: "Mr. & Mrs. Verma",
                brideParents: "Mr. & Mrs. Singh",
                inviteLine: "joyfully invite you to share in their happiness",
                mapUrl: "https://maps.google.com"
            },
            ta: {
                frontTitle: "திருமண அழைப்பிதழ்",
                title: "திருமண அழைப்பிதழ்",
                groom: "ரோஹன்",
                bride: "அனன்யா",
                date: "05.12.2024",
                venue: "ITC கிராண்ட் சோழா,\nசென்னை",
                groomParents: "திரு. & திருமதி. வர்மா",
                brideParents: "திரு. & திருமதி. சிங்க்",
                inviteLine: "தங்கள் மகிழ்ச்சியை பகிர்ந்து கொள்ள உங்களை அழைக்கிறோம்",
                mapUrl: "https://maps.google.com"
            }
        }
    },
    {
        id: 5,
        name: "Golden Glamour",
        preview: floral4,
        textColor: "#b45309", // amber-700
        accentColor: "#78350f", // amber-900
        illustration: coupleIllustration,
        backPattern: backPattern,
        defaultText: {
            en: {
                frontTitle: "Wedding Ceremony",
                title: "Wedding Ceremony",
                groom: "Siddharth",
                bride: "Meera",
                date: "30.01.2025",
                venue: "Taj Connemara,\nChennai",
                groomParents: "Mr. & Mrs. Reddy",
                brideParents: "Mr. & Mrs. Rao",
                inviteLine: "solicit your gracious presence on the auspicious occasion",
                mapUrl: "https://maps.google.com"
            },
            ta: {
                frontTitle: "திருமண விழா",
                title: "திருமண விழா",
                groom: "சித்தார்த்",
                bride: "மீரா",
                date: "30.01.2025",
                venue: "தாஜ் கன்னிமாரா,\nசென்னை",
                groomParents: "திரு. & திருமதி. ரெட்டி",
                brideParents: "திரு. & திருமதி. ராவ்",
                inviteLine: "இந்த மங்களகரமான நாளில் உங்கள் வருகையை சிறப்பிக்க வேண்டுகிறோம்",
                mapUrl: "https://maps.google.com"
            }
        }
    },
    {
        id: 6,
        name: "Lavender Dreams",
        preview: floral3,
        textColor: "#6b21a8", // purple-800
        accentColor: "#581c87", // purple-900
        filter: "hue-rotate(290deg)",
        illustration: coupleIllustration,
        backPattern: backPattern,
        defaultText: {
            en: {
                frontTitle: "Wedding Invitation",
                title: "Wedding Invitation",
                groom: "Aditya",
                bride: "Diya",
                date: "12.03.2025",
                venue: "Feathers Hotel,\nChennai",
                groomParents: "Mr. & Mrs. Gupta",
                brideParents: "Mr. & Mrs. Jain",
                inviteLine: "together with their parents invite you to celebrate their love",
                mapUrl: "https://maps.google.com"
            },
            ta: {
                frontTitle: "திருமண அழைப்பிதழ்",
                title: "திருமண அழைப்பிதழ்",
                groom: "ஆதித்யா",
                bride: "தியா",
                date: "12.03.2025",
                venue: "ஃபெதர்ஸ் ஹோட்டல்,\nசென்னை",
                groomParents: "திரு. & திருமதி. குப்தா",
                brideParents: "திரு. & திருமதி. ஜெயின்",
                inviteLine: "தங்கள் அன்பை கொண்டாட உங்களை அழைக்கிறோம்",
                mapUrl: "https://maps.google.com"
            }
        }
    },
    {
        id: 7,
        name: "Burgundy Bliss",
        preview: floral2, // Red base
        textColor: "#881337", // rose-900
        accentColor: "#4c0519", // rose-950
        filter: "hue-rotate(320deg) contrast(1.2)",
        illustration: coupleIllustration,
        backPattern: backPattern,
        defaultText: {
            en: {
                frontTitle: "Wedding Invitation",
                title: "Wedding Invitation",
                groom: "Vikrant",
                bride: "Sanya",
                date: "22.08.2025",
                venue: "Hyatt Regency,\nChennai",
                groomParents: "Mr. & Mrs. Malhotra",
                brideParents: "Mr. & Mrs. Chopra",
                inviteLine: "request the honor of your presence",
                mapUrl: "https://maps.google.com"
            },
            ta: {
                frontTitle: "திருமண அழைப்பிதழ்",
                title: "திருமண அழைப்பிதழ்",
                groom: "விக்ராந்த்",
                bride: "சன்யா",
                date: "22.08.2025",
                venue: "ஹயாட் ரீஜென்சி,\nசென்னை",
                groomParents: "திரு. & திருமதி. மல்ஹோத்ரா",
                brideParents: "திரு. & திருமதி. சோப்ரா",
                inviteLine: "உங்கள் வரவை அன்புடன் எதிர்பார்க்கிறோம்",
                mapUrl: "https://maps.google.com"
            }
        }
    },
    {
        id: 8,
        name: "Teal Treasure",
        preview: floral3, // Peach base
        textColor: "#115e59", // teal-800
        accentColor: "#0f766e", // teal-700
        filter: "hue-rotate(160deg) saturate(1.5)",
        illustration: coupleIllustration,
        backPattern: backPattern,
        defaultText: {
            en: {
                frontTitle: "Wedding Invitation",
                title: "Wedding Invitation",
                groom: "Arnav",
                bride: "Khushi",
                date: "09.09.2025",
                venue: "Taj Fisherman's Cove,\nChennai",
                groomParents: "Mr. & Mrs. Raizada",
                brideParents: "Mr. & Mrs. Gupta",
                inviteLine: "cordially invite you to the wedding",
                mapUrl: "https://maps.google.com"
            },
            ta: {
                frontTitle: "திருமண அழைப்பிதழ்",
                title: "திருமண அழைப்பிதழ்",
                groom: "அர்னவ்",
                bride: "குஷி",
                date: "09.09.2025",
                venue: "தாஜ் ஃபிஷர்மேன்ஸ் கோவ்,\nசென்னை",
                groomParents: "திரு. & திருமதி. ரைசாடா",
                brideParents: "திரு. & திருமதி. குப்தா",
                inviteLine: "உங்கள் நல்வரவை விரும்பும்",
                mapUrl: "https://maps.google.com"
            }
        }
    },
    {
        id: 9,
        name: "Midnight Magic",
        preview: floral1, // Pink base
        textColor: "#1e1b4b", // indigo-950
        accentColor: "#312e81", // indigo-900
        filter: "hue-rotate(200deg) brightness(0.9) contrast(1.2)",
        illustration: coupleIllustration,
        backPattern: backPattern,
        defaultText: {
            en: {
                frontTitle: "Wedding Invitation",
                title: "Wedding Invitation",
                groom: "Dhruv",
                bride: "Tara",
                date: "15.11.2025",
                venue: "Radisson Blu,\nChennai",
                groomParents: "Mr. & Mrs. Saxena",
                brideParents: "Mr. & Mrs. Gill",
                inviteLine: "with joy in our hearts",
                mapUrl: "https://maps.google.com"
            },
            ta: {
                frontTitle: "திருமண அழைப்பிதழ்",
                title: "திருமண அழைப்பிதழ்",
                groom: "துருவ்",
                bride: "தாரா",
                date: "15.11.2025",
                venue: "ராடிசன் ப்ளூ,\nசென்னை",
                groomParents: "திரு. & திருமதி. சக்சேனா",
                brideParents: "திரு. & திருமதி. கில்",
                inviteLine: "எங்கள் இல்ல திருமண விழாவிற்கு அழைக்கிறோம்",
                mapUrl: "https://maps.google.com"
            }
        }
    },
    {
        id: 10,
        name: "Burnt Orange",
        preview: floral4, // Gold base
        textColor: "#7c2d12", // orange-900
        accentColor: "#9a3412", // orange-800
        filter: "sepia(0.5) hue-rotate(-20deg) saturate(1.5)",
        illustration: coupleIllustration,
        backPattern: backPattern,
        defaultText: {
            en: {
                frontTitle: "Wedding Invitation",
                title: "Wedding Invitation",
                groom: "Kabir",
                bride: "Naina",
                date: "01.12.2025",
                venue: "The Westin,\nChennai",
                groomParents: "Mr. & Mrs. Thapar",
                brideParents: "Mr. & Mrs. Talwar",
                inviteLine: "seek your blessings",
                mapUrl: "https://maps.google.com"
            },
            ta: {
                frontTitle: "திருமண அழைப்பிதழ்",
                title: "திருமண அழைப்பிதழ்",
                groom: "கபீர்",
                bride: "நைனா",
                date: "01.12.2025",
                venue: "தி வெஸ்டின்,\nசென்னை",
                groomParents: "திரு. & திருமதி. தாப்பர்",
                brideParents: "திரு. & திருமதி. தல்வார்",
                inviteLine: "உங்கள் ஆசீர்வாதத்தை நாடுகிறோம்",
                mapUrl: "https://maps.google.com"
            }
        }
    },
    {
        id: 11,
        name: "Violet Vibes",
        preview: floral1, // Pink base
        textColor: "#4c1d95", // violet-900
        accentColor: "#5b21b6", // violet-800
        filter: "hue-rotate(260deg) saturate(1.2)",
        illustration: coupleIllustration,
        backPattern: backPattern,
        defaultText: {
            en: {
                frontTitle: "Wedding Invitation",
                title: "Wedding Invitation",
                groom: "Vihaan",
                bride: "Aarohi",
                date: "10.01.2026",
                venue: "Hilton,\nChennai",
                groomParents: "Mr. & Mrs. Roy",
                brideParents: "Mr. & Mrs. Basu",
                inviteLine: "celebrate with us",
                mapUrl: "https://maps.google.com"
            },
            ta: {
                frontTitle: "திருமண அழைப்பிதழ்",
                title: "திருமண அழைப்பிதழ்",
                groom: "விஹான்",
                bride: "ஆரோஹி",
                date: "10.01.2026",
                venue: "ஹில்டன்,\nசென்னை",
                groomParents: "திரு. & திருமதி. ராய்",
                brideParents: "திரு. & திருமதி. பாசு",
                inviteLine: "எங்களுடன் இணைந்து கொண்டாட அழைக்கிறோம்",
                mapUrl: "https://maps.google.com"
            }
        }
    }
];
