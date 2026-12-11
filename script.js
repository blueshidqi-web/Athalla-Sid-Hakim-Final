const header = document.getElementById("header");
const SHRINK_THRESHOLD = 180;
const EXPAND_THRESHOLD = 120;
let isTicking = false;
let isShrunk = false;

const pageParams = new URLSearchParams(window.location.search);
const isSearchResultsPage =
    pageParams.has("search") || pageParams.has("category");

function updateHeader() {
    if (isSearchResultsPage) {
        isShrunk = true;
    } else if (!isShrunk && window.scrollY >= SHRINK_THRESHOLD) {
        isShrunk = true;
    } else if (isShrunk && window.scrollY <= EXPAND_THRESHOLD) {
        isShrunk = false;
    }

    header.classList.toggle("scrolled", isShrunk);
    document.body.classList.toggle("scrolled", isShrunk);
    isTicking = false;
}

window.addEventListener("scroll", function () {
    if (!isTicking) {
        window.requestAnimationFrame(updateHeader);
        isTicking = true;
    }
});

updateHeader();



const articles = [
    {
        id: "spongebob",
        title: "SpongeBob SquarePants",
        category: "2D Animation",
        keywords: ["hand-drawn", "television", "spongebob", "cartoon", "2D", "animation", "Nickelodeon", "Stephen Hillenburg", "Bikini Bottom", "Mermaid Man", "Barnacle Boy", "Patrick Star", "Squidward Tentacles", "Mr. Krabs", "Plankton", "Sandy Cheeks"],
        featured: true,
        image: "spingebill.jpg",
        body: `SpongeBob SquarePants, also known simply as SpongeBob, is an American animated comedy television series created by marine science educator and animator Stephen Hillenburg for Nickelodeon. It first aired as a sneak peek after the Kids' Choice Awards on May 1, 1999, and officially premiered on July 17, 1999. It follows the adventures of SpongeBob SquarePants, an anthropomorphic yellow sea sponge, and his aquatic friends in the underwater city of Bikini Bottom.

Many of the series' ideas originated in The Intertidal Zone, an educational comic book about undersea life that Hillenburg created in the 1980s. After working on Nickelodeon's Rocko's Modern Life, he developed SpongeBob into a television series and pitched it to Nickelodeon in 1997. The network's executives wanted SpongeBob to be a child in school, but Hillenburg preferred SpongeBob to be an adult. He compromised by creating the character Mrs. Puff, SpongeBob's boat-driving teacher, which allowed SpongeBob to attend school as an adult. Hillenburg departed from the series after the first three seasons and the production of The SpongeBob SquarePants Movie (2004), but returned in 2015 until his death in 2018.

SpongeBob has received widespread critical acclaim since its release, with praise given to its characters, surreal humor, writing, visuals, animation, and Hawaiian-influenced soundtrack. It quickly became Nickelodeon's highest-rated program and has earned a variety of awards, including six Annie Awards, eight Golden Reel Awards, four Emmy Awards, two BAFTA Children's Awards, and a record twenty-three Kids' Choice Awards. It is often considered to be one of the greatest animated series of all time. The show has been noted as a cultural touchstone for Millennials and Generation Z, and it has spawned numerous internet memes.

The series has run for seventeen seasons. Its eighteenth season premiered on November 27, 2026. On June 9, 2026, the series was renewed for a sixteenth production cycle, which would consist of the eighteenth and nineteenth seasons. SpongeBob is the fourth longest-running American animated series in history, and the longest-running American children's animated series as of 2026. Its popularity has made it a multimedia franchise and Nickelodeon's most profitable program, generating over $16 billion in merchandising revenue by 2024. The franchise now includes four theatrical feature films, two streaming feature films, a Broadway musical, a comic book series, numerous video games and two spin-off series: Kamp Koral: SpongeBob's Under Years (2021–2024) and The Patrick Star Show (2021–present).`
    },

    {
    id: "bob-clampett",
    title: "Bob Clampett",
    category: "Artists",
    keywords: ["animator", "director", "Warner Bros.", "cartoons", "Looney Tunes", "Merrie Melodies", "Time for Beany", "Beany and Cecil", "Porky Pig", "Daffy Duck", "Tweety", "Porky in Wackyland", "The Great Piggy Bank Robbery", "puppetry", "animation history", "bugs bunny"],
    featured: true,
    image: "clampettwuzhere.jpg",
    body: `Robert Emerson Clampett Sr. (May 8, 1913 – May 2, 1984) was an American animator, director, producer and puppeteer best known for his work on the Looney Tunes and Merrie Melodies animated series from Warner Bros. Cartoons as well as the television shows Time for Beany and Beany and Cecil.

He was born and raised not far from Hollywood and, early in life, showed an interest in animation and puppetry. After dropping out of high school in 1931, he joined the team at Harman-Ising Productions and began working on the studio's newest short subjects, Looney Tunes and Merrie Melodies. Clampett was promoted to a directorial position in 1937. During his 15 years at the studio, he directed 84 cartoons later deemed classic, and designed some of the studio's most famous characters, including Porky Pig, Daffy Duck, and Tweety. Among his most acclaimed films are Porky in Wackyland (1938) and The Great Piggy Bank Robbery (1946). He left Warner Bros. Cartoons in 1946 and turned his attention to television, creating the puppet show Time for Beany in 1949. A later animated version of the series, Beany and Cecil, was initially broadcast on ABC in 1962 and rerun until 1967. It is considered the first fully creator-driven television series and carried the byline "a Bob Clampett Cartoon".

In his later years, Clampett toured college campuses and animation festivals as a lecturer on the history of animation. His Warner cartoons have seen renewed praise in decades since for their surrealistic qualities, energetic and outrageous animation, and irreverent, wordplay-laden humor. Animation historian Jerry Beck lauded Clampett for "putting the word 'looney' in Looney Tunes. clampett's cartoons were the most anarchic and zany of the golden age of American animation, and his work has influenced generations of animators."`
},

    {
        id: "gumby",
        title: "Gumby",
        category: "Stop Motion",
        keywords: ["clay", "stop motion", "gumby", "puppet", "animation", "art", "television", "nostalgia", "classic", "retro"],
        featured: true,
        image: "Fz8v7viaUAATTow.jpg",
        body: "Gumby is an American character and associated media franchise created by Art Clokey. He is a shape shifting green humanoid that is animated with claymation. Gumby stars in two television series, the film Gumby: The Movie, and other media. Gumby immediately became an American cultural icon, spawning tributes, parodies, and merchandising."
    },
    {
        id: "flintstones",
        title: "The Flintstones",
        category: "2D Animation",
        keywords: ["hand-drawn", "classic", "television", "flintstones", "cartoon", "2D", "animation", "Hanna-Barbera", "Fred Flintstone", "Wilma Flintstone", "Barney Rubble", "Betty Rubble", "Pebbles Flintstone", "Bamm-Bamm Rubble"],
        featured: false,
        image: "The-Flintstones.webp",
        body: "The Flintstones is an American animated sitcom produced by Hanna-Barbera Productions. It originally aired on ABC from September 30, 1960, to April 1, 1966, and was the first animated series to hold a prime-time slot on television. The show is set in the prehistoric town of Bedrock and follows the lives of the Flintstone family, consisting of Fred Flintstone, his wife Wilma, their daughter Pebbles, and their pet dinosaur Dino. The series also features their neighbors and best friends, the Rubbles: Barney Rubble, his wife Betty, and their son Bamm-Bamm. The Flintstones was inspired by the live-action sitcom The Honeymooners and was designed to appeal to both children and adults. It was known for its humor, social satire, and clever use of prehistoric technology as a parody of modern conveniences. The show was a critical and commercial success, leading to various spin-offs, merchandise, and adaptations, including feature films and video games. The Flintstones remains a beloved classic in the history of animation."
    },
     {
        id: "cars",
        title: "Cars",
        category: "3D Animation",
        keywords: ["3D", "action", "Pixar", "Disney", "Cars", "Lightning McQueen", "Mater", "Sally Carrera", "Doc Hudson", "Luigi", "Guido", "Ramone", "Flo", "Sheriff", "Fillmore", "Sarge", "Chick Hicks"],
        featured: false,
        image: "cars-2006-movie-rev-1-2048x1222.jpg",
        body: "Cars is a 2006 American animated sports comedy film directed by John Lasseter, who co-wrote it with Joe Ranft, Dan Fogelman, Kiel Murray, Phil Lorin and Jorgen Klubien. Produced by Pixar Animation Studios for Walt Disney Pictures, the film stars Paul Newman and Owen Wilson, with an ensemble voice cast consisting of Bonnie Hunt, Larry the Cable Guy, Tony Shalhoub, Cheech Marin, Michael Wallis, George Carlin, Paul Dooley, Jenifer Lewis, Guido Quaroni, Michael Keaton, Katherine Helmond, John Ratzenberger, and Richard Petty. Set in a world populated entirely by anthropomorphic vehicles, the film follows a young self-obsessed racecar named Lightning McQueen (Wilson) who, on the way to the most important race of his life for the Piston Cup, becomes stranded in a forgotten town along U.S. Route 66 called Radiator Springs, where he learns about friendship and begins to reevaluate his priorities. Development for Cars started in 1998 following discussions between Lasseter and Klubien after production of A Bug's Life had wrapped. Klubien began to develop a new script titled The Yellow Car, which was about an electric car living in a gas-guzzling world. Shortly after, production was resumed with major script changes. The film was inspired by Lasseter's experiences on a cross-country road trip. Randy Newman composed the film's score, while artists such as Sheryl Crow, Rascal Flatts, John Mayer, and Brad Paisley contributed to the film's soundtrack. Cars ultimately served as the final film independently produced by Pixar after its purchase by Disney in January 2006. Cars premiered on May 26, 2006, at Lowe's Motor Speedway in Concord, North Carolina, and was theatrically released in the United States on June 9 to generally positive reviews and commercial success, grossing $484 million worldwide against a budget of $120 million, becoming the sixth-highest-grossing film of 2006. It received two nominations at the 79th Academy Awards, including Best Animated Feature, and it won both the Annie Award for Best Animated Feature and the Golden Globe Award for Best Animated Feature Film. The film was dedicated to Ranft, who died in a car crash during the film's production. The success of Cars launched a multimedia franchise that includes two sequels: Cars 2 (2011) and Cars 3 (2017), as well as two spin-off films produced by Disneytoon Studios: Planes (2013) and Planes: Fire and Rescue (2014)."
    },
    {
        id: "Daffy Duck",
        title: "Daffy Duck",
        category: "Characters",
        keywords: ["Daffy Duck", "Looney Tunes", "Merrie Melodies", "cartoon", "animation", "warner bros", "classic", "animated character", "character design", "screwball", "zany", "comic relief", "slapstick", "satire", "parody", "character"],
        featured: false,
        image: "img_7558.webp",
        body: "Daffy Duck is a classic animated character created by Tex Avery and Bob Clampett for Warner Bros. He first appeared in the 1937 cartoon Porky's Duck Hunt. Daffy is known for his zany personality, distinctive voice, and his rivalry with Bugs Bunny. Over the years, he has become one of the most iconic characters in animation history, appearing in numerous cartoons, films, and television shows. Daffy Duck's character has evolved from a screwball, unpredictable duck to a more self-centered and greedy character, often serving as comic relief in various storylines. He has been featured in many memorable cartoons, including Duck Amuck, where he is tormented by an unseen animator, and The Great Piggy Bank Robbery, where he takes on the role of a detective. Daffy's enduring popularity has made him a beloved figure in the world of animation. Daffy Duck has also appeared in various merchandise, video games, and theme park attractions, solidifying his status as a cultural icon."
    },
    {
        id: "azumanga-daioh",
        title: "Azumanga Daioh",
        category: "2D Animation",
        keywords: ["Azumanga Daioh", "anime", "slice of life", "comedy", "school anime", "shojo", "classic anime", "animated series", "character development", "friendship", "humor"],
        featured: true,
        image: "azumanga-daioh.webp",
        body: "Azumanga Daioh is a Japanese manga series created by Kiyoko Arakawa. It was adapted into an animated television series by Studio Pierrot. The series follows the daily lives of a group of high school girls in Osaka, Japan, focusing on their friendships, adventures, and humorous situations. Azumanga Daioh is known for its cute character designs, witty dialogue, and portrayal of teenage life. The show has gained a dedicated fanbase and has been praised for its unique storytelling and endearing characters."
    },
    
    {
        id: "moomins",
        title: "Moomins (90s)",
        category: "2D Animation",
        keywords: ["Moomins", "Tove Jansson", "Finnish literature", "children's books", "animated series", "family-friendly", "fantasy", "adventure", "friendship"],
        featured: true,
        image: "Tanoshii-moomin-ikka_00.jpg",
        body: "The Moomins are a fictional family of characters created by Finnish author Tove Jansson. The Moomins were first introduced in a series of children's books in the 1940s and later adapted into an animated television series in the 1990s. The series follows the adventures of the Moomin family and their friends in the whimsical world of Moominvalley."
    },
    {
        id: "chuck-jones",
        title: "Chuck Jones",
        category: "Artists",
        keywords: ["Chuck Jones", "animator", "director", "Warner Bros.", "Looney Tunes", "Merrie Melodies", "animation history", "character design", "storytelling", "humor"],
        featured: false,
        image: "images.jpg",
        body: `Charles Martin Jones (September 21, 1912 – February 22, 2002), known professionally as Chuck Jones, was an American animator, filmmaker, painter, and voice actor, best known for his work with Warner Bros. Cartoons on the Looney Tunes and Merrie Melodies series of shorts. He wrote, produced, and/or directed many classic animated cartoon shorts starring Bugs Bunny, Daffy Duck, Wile E. Coyote and the Road Runner, Pepé Le Pew, Marvin the Martian, and Porky Pig, among others.

Jones started his career at Leon Schlesinger Productions in 1933, animating for director Tex Avery and his co-worker Bob Clampett, before receiving his own directorial unit after Frank Tashlin's departure. Initially known for his Disney-esque cartoons focusing on story and characters, he slowly developed a wry and fast-paced sense of humor that defined the series' most notable cartoons and gained prominence at the studio. During World War II, Jones directed many of the Private Snafu (1943–1946) shorts which were shown to members of the United States military.

After his career at Warner Bros. ended in 1962, Jones started Sib Tower 12 Productions and began producing cartoons for Metro-Goldwyn-Mayer, including a new series of Tom and Jerry shorts (1963–1967) as well as the television adaptations of Dr. Seuss's How the Grinch Stole Christmas! (1966) and Horton Hears a Who! (1970). He later started his own studio, Chuck Jones Enterprises, where he directed and produced the film adaptation of Norton Juster's The Phantom Tollbooth (1970).

Jones's work along with the other animators was showcased in the documentary Bugs Bunny: Superstar (1975). Jones directed the first feature-length animated Looney Tunes compilation film, The Bugs Bunny/Road Runner Movie (1979). In 1990 he wrote his memoir, Chuck Amuck: The Life and Times of an Animated Cartoonist, which was made into a documentary film, Chuck Amuck (1991). He was also profiled in the American Masters documentary Chuck Jones: Extremes & Inbetweens – A Life in Animation (2000) which aired on PBS.

Two Warner Brothers cartoons that Jones directed, For Scent-imental Reasons and So Much for So Little, won Academy Awards for Best Animated Short Film, though at this time it was customary for the statuette to be given to a cartoon's producer, not the director. Jones did not receive a Best Animated Short Film Oscar of his own until winning for The Dot and the Line in 1966. Robin Williams later presented Jones with an Honorary Academy Award in 1996 for his work in the animation industry.

Film historian Leonard Maltin has praised Jones's work at Warner Bros., MGM and Chuck Jones Enterprises. In Jerry Beck's 1994 book The 50 Greatest Cartoons, a group of animation professionals ranked What's Opera, Doc? (1957) as the greatest cartoon of all time, with ten of the entries being directed by Jones including Duck Amuck (1953), Duck Dodgers in the 24½th Century (1953), One Froggy Evening (1955), Rabbit of Seville (1950), and Rabbit Seasoning (1952).`
    },
    {
        id: "mio-mao",
        title: "Mio Mao",
        category: "Stop Motion",
        keywords: ["Mio Mao", "stop motion", "animation", "film", "cartoon", "puppet", "claymation", "short film", "children's animation", "creative storytelling"],
        featured: false,
        image: "unnamed.jpg",
        body: `Mio Mao is a stop-motion animated children's television series created by Italian animator Francesco Misseri. The show features two curious kittens, Mio and Mao, who explore their surroundings and embark on various adventures. The series is known for its charming animation style, engaging storytelling, and educational content that encourages young viewers to learn about the world around them. Each episode typically focuses on themes of friendship, problem-solving, and discovery, making it a beloved program for children and families alike.`
    },
    {
        id: "oggy-and-the-cockroaches",
        title: "Oggy and the Cockroaches",
        category: "2D Animation",
        keywords: ["Oggy and the Cockroaches", "cartoon", "animation", "film", "comedy", "adventure", "humor", "family-friendly", "creative storytelling", "children's entertainment", "french animation"],
        featured: false,
        image: "Fart_chase.webp",
        body: `Oggy and the Cockroaches (French: Oggy et les Cafards) is an animated television series created by Jean-Yves Raimbaud and produced by Gaumont Multimedia for season 1 and Xilam Animation for seasons 2–8 (in co-production with Les Productions Coquerelles for season 2). It chronicles the comedic exploits and burlesque adventures of a rotund, blue cat named Oggy, whose days are always ruined by three cockroaches – Joey, Marky, and Dee Dee respectively – who regularly cause mischief at his home. The show employs the use of silent comedy, with characters not speaking and using unintelligible gibberish vocalizations, gestures, facial expressions, sound effects and sardonic laughter to communicate. Complex sequences (presenting a scene or context) are illustrated with images, sometimes in written text, speech balloons, or pictograms. In India, however, the series is notably aired on some television channels with voice-acted dialogue in Hindi and other languages. The series premiered in September 1999 on France 3, and was licensed internationally in over 190 territories. It ended in January 2019, having released seven seasons and 169 half-hour episodes (501 seven-to-fourteen-minute segments) in over two decades to date. The cartoon relies on slapstick humour, much like its inspiration Tom and Jerry; although traditional slapstick cartoon characters prefer dropping anvils and pianos on each other, Oggy and the Cockroaches sometimes uses atomic bombs or submarines. In September 2020, an eighth season, which acted as a reboot series, was announced, entitled Oggy and the Cockroaches: Next Generation, in which Oggy takes care of Piya, a young elephant from India. It was released worldwide on Netflix on 28 July 2022. In 2021, a spin-off, Oggy Oggy, was released, focusing on the adventures of a kitten version of Oggy without the cockroaches. On 10 March 2026, it was announced that a ninth season was in production and it is slated to be released sometime around late 2027 to early 2028, making it one of the longest running series in the world, at 28 years.`
    },
    
    {
        id: "tex-avery",
        title: "Tex Avery",
        category: "Artists",
        keywords: ["Tex Avery", "animator", "director", "Warner Bros.", "MGM", "cartoons", "Looney Tunes", "Merrie Melodies", "animation history", "character design", "humor"],
        featured: false,
        image: "Tex_Avery_(1941)_(cropped).jpg",
        body: `Frederick Bean "Tex" Avery (February 26, 1908 – August 26, 1980) was an American animator, cartoonist, voice actor, and director, known for his work during the golden age of American animation. He is best remembered for his innovative and influential contributions to the animation industry, particularly during his time at Warner Bros. and Metro-Goldwyn-Mayer (MGM). Avery's work is characterized by its fast-paced, zany humor, exaggerated character designs, and groundbreaking visual gags. He played a significant role in shaping the personalities of iconic characters such as Bugs Bunny, Daffy Duck, and Droopy. Avery's cartoons often pushed the boundaries of animation, experimenting with timing, visual effects, and breaking the fourth wall. His influence can be seen in the work of many animators who followed him, and his legacy continues to be celebrated in the world of animation. his innovative approach to storytelling and comedic timing has left a lasting impact on the animation industry, making him one of the most revered figures in the history of animated entertainment. his filmography includes classics such as "Red Hot Riding Hood," "The Shooting of Dan McGoo," and "King-Size Canary," which are still celebrated for their humor and creativity. Avery's work has inspired generations of animators and continues to be studied and appreciated by animation enthusiasts worldwide.`
    },
    {
        id: "private-snafu",
        title: "Private Snafu",
        category: "animation history",
        keywords: ["Private Snafu", "World War II", "animated shorts", "military training", "propaganda", "cartoons", "animation history", "educational films"],
        featured: false,
        image: "Private_SNAFU.jpg",
        body: `Private Snafu is a series of animated shorts produced by the U.S. Army during World War II. The shorts were created to provide military training and education to American soldiers. The series features a character named Private Snafu, who represents the typical American soldier of the era. The cartoons were known for their humor and satirical take on military life and training. They were widely distributed and shown in military theaters across the United States. The series is considered an important part of American animation history, particularly in the context of wartime propaganda and educational filmmaking.`
    },
    {
        id: "syncro-vox",
        title: "Syncro-Vox",
        category: "animation history",
        keywords: ["Syncro-Vox", "animation technique", "television", "cartoons", "limited animation", "voice synchronization", "animation history"],
        featured: false,
        image: "rsz_clutch_cargo_vox_6276.webp",
        body: `Syncro-Vox was an animation technique developed in the 1930s and 1940s, primarily used in the production of animated cartoons. The technique involved synchronizing voice acting with animated movements, creating a more natural and engaging viewing experience. It was employed by various animation studios, including those associated with Warner Bros. and MGM, to enhance the quality and appeal of their animated content. Syncro-Vox played a significant role in the evolution of animation technology and contributed to the golden age of American animation.`
    }
];

function getArticleSummary(article) {
    if (article.summary) return article.summary;
    const firstParagraph = article.body.split(/\n\s*\n/)[0].trim();
    if (firstParagraph.length <= 180) return firstParagraph;
    return `${firstParagraph.slice(0, 177).trim()}...`;
}

document.querySelectorAll(".category").forEach((button) => {
    button.addEventListener("click", () => {
        const category = button.textContent.trim();
        window.location.href =
            `index.html?category=${encodeURIComponent(category)}`;
    });
});

const searchInput = document.getElementById("article-search");
const suggestions = document.getElementById("search-suggestions");

if (searchInput && suggestions) {
    searchInput.addEventListener("input", () => {
        const query = searchInput.value.trim().toLowerCase();
        suggestions.replaceChildren();

        if (!query) {
            suggestions.classList.remove("is-visible");
            return;
        }

        const seen = new Set();
        const matches = [];

        articles.forEach((article) => {
            const terms = [article.title, ...(article.keywords || [])];
            terms.forEach((term) => {
                const normalizedTerm = term.toLowerCase();
                if (normalizedTerm.startsWith(query) && !seen.has(normalizedTerm)) {
                    seen.add(normalizedTerm);
                    matches.push(term);
                }
            });
        });

        matches.slice(0, 5).forEach((term) => {
            const item = document.createElement("li");
            const link = document.createElement("a");

            link.href = `index.html?search=${encodeURIComponent(term)}`;
            link.textContent = term;
            item.appendChild(link);
            suggestions.appendChild(item);
        });

        if (matches.length === 0) {
            const item = document.createElement("li");
            item.textContent = "No suggestions found";
            suggestions.appendChild(item);
        }

        suggestions.classList.add("is-visible");
    });
}

const searchQuery = pageParams.get("search");
const categoryQuery = pageParams.get("category");
const hasSearchQuery = searchQuery !== null && searchQuery.trim() !== "";
const hasCategoryQuery = categoryQuery !== null && categoryQuery.trim() !== "";
const searchResults = document.getElementById("search-results");

if ((hasSearchQuery || hasCategoryQuery) && searchResults) {
    document.body.classList.add("search-results-page");
    const queryTerms = hasSearchQuery
        ? searchQuery.trim().toLowerCase().split(/\s+/)
        : [];
    const featuredSection = document.querySelector(".featured");
    const resultsHeading = document.getElementById("search-results-heading");
    const resultGroups = document.getElementById("search-result-groups");

    if (featuredSection && resultsHeading && resultGroups) {
        featuredSection.hidden = true;
        searchResults.hidden = false;
        resultsHeading.textContent = hasCategoryQuery
            ? `${categoryQuery} Articles`
            : `Search results for "${searchQuery}"`;

        if (searchInput && hasSearchQuery) searchInput.value = searchQuery;

        const matches = articles.filter((article) => {
    const matchesCategory = !hasCategoryQuery ||
        article.category === categoryQuery ||
        (article.tags || []).includes(categoryQuery);

    const searchableText = [
        article.title,
        article.category,
        getArticleSummary(article),
        article.body,
        ...(article.keywords || [])
    ].join(" ").toLowerCase();

    const matchesSearch = !hasSearchQuery ||
        queryTerms.every((term) => searchableText.includes(term));

    return matchesCategory && matchesSearch;
});

const groups = new Map();
matches.forEach((article) => {
    const category = article.category || "Other";
    if (!groups.has(category)) groups.set(category, []);
    groups.get(category).push(article);
});
       
        if (matches.length === 0) {
            const message = document.createElement("p");
            message.textContent = "No matching articles found.";
            resultGroups.appendChild(message);
        }

        groups.forEach((groupArticles, category) => {
            const group = document.createElement("section");
            group.className = "search-result-group";

            const heading = document.createElement("h3");
            heading.textContent = category;
            group.appendChild(heading);

            const cards = document.createElement("div");
            cards.className = "article-grid";
            groupArticles.forEach((article) => {
                const link = document.createElement("a");
                link.className = "article-card";

                link.href = `article.html?id=${encodeURIComponent(article.id)}`;

                if (article.image) {
                    const image = document.createElement("img");
                    image.src = article.image;
                    image.alt = `Illustration for ${article.title}`;
                    link.appendChild(image);
                }

                const title = document.createElement("h3");
                title.textContent = article.title;
                link.appendChild(title);

                const summary = document.createElement("p");
                summary.textContent = getArticleSummary(article);
                link.appendChild(summary);

                cards.appendChild(link);
            });

            group.appendChild(cards);
            resultGroups.appendChild(group);
        });
    }
}

const articleTitle = document.getElementById("article-title");

if (articleTitle) {
    const articleId = new URLSearchParams(window.location.search).get("id");
    const article = articles.find((item) => item.id === articleId);

    if (article) {
        document.getElementById("article-category").textContent = article.category;
        articleTitle.textContent = article.title;

        const articleBody = document.getElementById("article-body");
        const paragraphs = article.body.split(/\n\s*\n/).filter((paragraph) => paragraph.trim());
        articleBody.replaceChildren(...paragraphs.map((paragraph) => {
            const element = document.createElement("p");
            element.textContent = paragraph.trim();
            return element;
        }));

        const image = document.getElementById("article-image");
        image.src = article.image;
        image.alt = article.title;
    } else {
        articleTitle.textContent = "Article not found";
    }
}