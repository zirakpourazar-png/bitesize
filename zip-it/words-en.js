/* One card a line. The word, then five words its explainer must not say. */
const WORDS_EN=`New Year’s Eve:Midnight,December,January,Party,Countdown
Fireworks:Sky,Explode,Colours,Loud,Celebrate
Santa Claus:Beard,Red,Presents,Reindeer,Christmas
Snowman:Carrot,Winter,Cold,Build,White
Champagne:Bubbles,Wine,Cork,Celebrate,France
Resolution:New Year,Promise,January,Gym,Change
Mother-in-law:Wife,Husband,Marriage,Family,Mum
Honeymoon:Wedding,Couple,Holiday,Married,Hotel
Best man:Wedding,Groom,Ring,Speech,Friend
Divorce:Marriage,Lawyer,Split,Wedding,Ex
Vampire:Blood,Teeth,Garlic,Bat,Night
Zombie:Dead,Brains,Bite,Walk,Film
Ghost:White,Sheet,Haunted,Dead,Boo
Mummy:Egypt,Pyramid,Bandage,Dead,Pharaoh
Mermaid:Fish,Tail,Sea,Woman,Swim
Alien:Space,Planet,Green,UFO,Mars
Pirate:Ship,Treasure,Parrot,Captain,Eye patch
Clown:Circus,Nose,Funny,Red,Make-up
Magician:Hat,Rabbit,Trick,Cards,Wand
Astronaut:Space,Moon,Rocket,Suit,Earth
Detective:Clue,Crime,Police,Murder,Solve
Superhero:Cape,Power,Fly,Film,Save
Robot:Metal,Machine,Human,Battery,AI
Princess:King,Crown,Castle,Prince,Fairy tale
Dentist:Teeth,Drill,Mouth,Doctor,Pain
Ambulance:Hospital,Siren,Emergency,Sick,Drive
Surgery:Doctor,Hospital,Cut,Asleep,Knife
Vaccine:Needle,Arm,Disease,Doctor,Injection
Snoring:Sleep,Night,Noise,Nose,Loud
Sneeze:Bless you,Nose,Cold,Dust,Tissue
Hiccups:Water,Breath,Scare,Sound,Stop
Tickle:Laugh,Feet,Touch,Armpit,Feather
Fart:Smell,Gas,Bottom,Beans,Sound
Constipation:Toilet,Prunes,Stuck,Stomach,Go
Referee:Whistle,Match,Card,Football,Rules
Penalty:Goal,Football,Kick,Keeper,Foul
Goalkeeper:Gloves,Football,Net,Save,Catch
Boxing:Punch,Gloves,Ring,Fight,Knockout
Basketball:Hoop,Tall,Bounce,Ball,Dunk
Chess:King,Queen,Board,Checkmate,Pieces
Hide and seek:Count,Find,Children,Ten,Game
Tug of war:Rope,Pull,Team,Strong,Win
Kite:Wind,String,Fly,Sky,Child
Parachute:Plane,Jump,Fall,Sky,Open
Roller coaster:Scream,Ride,Theme park,Fast,Loop
Trampoline:Jump,Bounce,Garden,High,Children
Lifeguard:Drown,Beach,Pool,Swim,Save
Sunburn:Red,Beach,Cream,Skin,Hot
Passport:Country,Travel,Photo,Airport,Visa
Pilot:Plane,Fly,Captain,Airport,Cockpit
Suitcase:Travel,Clothes,Pack,Wheels,Holiday
Hitchhike:Thumb,Car,Road,Lift,Stranger
Traffic jam:Cars,Road,Stuck,Slow,Drive
Parking ticket:Car,Fine,Money,Police,Windscreen
Seat belt:Car,Safety,Crash,Plane,Fasten
Satnav:Map,Directions,Car,Turn,Lost
Camel:Desert,Hump,Animal,Water,Ride
Penguin:Black,White,Ice,Bird,Cold
Tortoise:Slow,Shell,Hare,Animal,Old
Giraffe:Neck,Tall,Africa,Animal,Spots
Hedgehog:Spikes,Small,Animal,Ball,Sharp
Chameleon:Colour,Change,Tongue,Lizard,Hide
Octopus:Arms,Eight,Sea,Ink,Tentacles
Mosquito:Bite,Blood,Itch,Summer,Buzz
Parrot:Talk,Bird,Pirate,Repeat,Colourful
Shark:Teeth,Sea,Fin,Bite,Jaws
Frog:Green,Jump,Pond,Prince,Croak
Monkey:Banana,Tree,Animal,Climb,Human
Selfie:Photo,Yourself,Phone,Stick,Camera
Emoji:Face,Message,Smile,Phone,Yellow
Wi-Fi:Internet,Password,Router,Connect,Wireless
Charger:Phone,Battery,Cable,Plug,Dead
Voice note:Message,Phone,Record,Listen,Talk
Influencer:Instagram,Followers,Famous,Social media,Advert
Spam:Email,Junk,Message,Advert,Folder
Password:Secret,Forget,Login,Computer,Letters
Breakfast:Morning,Eggs,Toast,Cereal,Meal
Ice cream:Cold,Cone,Summer,Vanilla,Lick
Pizza:Italy,Cheese,Slice,Dough,Round
Sushi:Japan,Fish,Raw,Rice,Chopsticks
Kebab:Meat,Turkey,Late,Lamb,Bread
Pineapple:Pizza,Fruit,Yellow,Tropical,Spiky
Garlic:Vampire,Smell,Breath,Bread,Clove
Chewing gum:Bubble,Mint,Mouth,Sticky,Chew
Popcorn:Cinema,Film,Salt,Corn,Snack
Chocolate:Cocoa,Sweet,Brown,Milk,Bar
Hangover:Drink,Morning,Head,Alcohol,Party
Barbecue:Meat,Grill,Summer,Fire,Garden
Microwave:Kitchen,Heat,Food,Fast,Beep
Vacuum cleaner:Dust,Carpet,Floor,Noise,Suck
Washing machine:Clothes,Dirty,Clean,Spin,Water
Remote control:TV,Channel,Button,Sofa,Battery
Lift:Floor,Up,Down,Button,Building
Umbrella:Rain,Wet,Open,Weather,Hand
Mirror:Look,Reflection,Glass,Face,Yourself
Pillow:Sleep,Head,Bed,Soft,Fight
Alarm clock:Wake,Morning,Ring,Bed,Time
Candle:Light,Wax,Cake,Burn,Birthday
Toilet paper:Wipe,Roll,White,Bottom,Bathroom
Toothbrush:Teeth,Paste,Clean,Mouth,Morning
Sock:Foot,Shoe,Pair,Wear,Smell
High heels:Shoes,Woman,Tall,Hurt,Feet
Wig:Hair,Fake,Bald,Head,Wear
Tattoo:Ink,Needle,Skin,Forever,Arm
Diet:Weight,Food,Salad,Thin,Lose
Gym:Weights,Muscle,Exercise,Sweat,Run
Push-up:Arms,Floor,Exercise,Chest,Army
Boss:Work,Job,Manager,Office,Fire
Meeting:Work,Office,Boss,Talk,Zoom
Rent:Flat,Landlord,Money,Month,Pay
Exam:School,Test,Study,Questions,Fail
Homework:School,Teacher,Dog,Home,Study
Gossip:Talk,Behind,Rumour,Secret,Friends
Lie:Truth,Tell,Pinocchio,Nose,False
Jealousy:Green,Partner,Envy,Feeling,Cheat
Titanic:Ship,Iceberg,Sink,Jack,Film
Earthquake:Shake,Ground,Building,Disaster,Move
Volcano:Lava,Erupt,Mountain,Hot,Ash
Rainbow:Colours,Rain,Sun,Gold,Sky
Desert:Sand,Hot,Camel,Dry,Sahara
Cactus:Spiky,Desert,Plant,Water,Sharp
Babysitter:Children,Parents,Evening,Look after,Money
Burglar:Steal,House,Night,Mask,Police
Karaoke:Sing,Microphone,Song,Bar,Lyrics`;
