import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace Locale{
    /**
     * A type that represents a geographic region, for use in specifying a locale or language.
     */
    export class Region{
        /**
         * Creates a new instance by decoding from the given decoder.
         * @paramLabel stringLiteral
         */
        constructor(stringLiteral: Swift.String);
        /**
         * The BCP 47 identifier of the region.
         */
        identifier: Swift.String
        /**
         * Creates a new instance by decoding from the given decoder.
         * @paramLabel _
         */
        constructor(param1: Swift.String);
        /**
         * A Boolean value that indicates whether the region is an ISO-defined region.
         */
        isISORegion: Swift.Bool
        /**
         * A pre-defined unknown or invalid region.
         */
        static unknown: Foundation.Locale.Region
        /**
         * An array of all the sub-regions of the region.
         */
        subRegions: Foundation.Locale.Region[]
        /**
         * The region that contains this region, if any.
         */
        containingRegion: Foundation.Locale.Region
        /**
         * The continent that contains this region, if any.
         */
        continent: Foundation.Locale.Region
        /**
         * An array of regions defined by ISO.
         */
        static isoRegions: Foundation.Locale.Region[]
        /**
         * Hashes the essential components of this value by feeding them into the given hasher.
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        /**
         * Encodes this value into the given encoder.
         * @paramLabel to
         */
        encode(to: Swift.Encoder): void;
        /**
         * The hash value.
         */
        hashValue: Swift.Int
        /**
         * Creates a new instance by decoding from the given decoder.
         * @paramLabel from
         */
        constructor(from: Swift.Decoder);
        static afghanistan: Foundation.Locale.Region
        static ålandIslands: Foundation.Locale.Region
        static albania: Foundation.Locale.Region
        static algeria: Foundation.Locale.Region
        static americanSamoa: Foundation.Locale.Region
        static andorra: Foundation.Locale.Region
        static angola: Foundation.Locale.Region
        static anguilla: Foundation.Locale.Region
        static antarctica: Foundation.Locale.Region
        static antiguaBarbuda: Foundation.Locale.Region
        static argentina: Foundation.Locale.Region
        static armenia: Foundation.Locale.Region
        static aruba: Foundation.Locale.Region
        static ascensionIsland: Foundation.Locale.Region
        static australia: Foundation.Locale.Region
        static austria: Foundation.Locale.Region
        static azerbaijan: Foundation.Locale.Region
        static bahamas: Foundation.Locale.Region
        static bahrain: Foundation.Locale.Region
        static bangladesh: Foundation.Locale.Region
        static barbados: Foundation.Locale.Region
        static belarus: Foundation.Locale.Region
        static belgium: Foundation.Locale.Region
        static belize: Foundation.Locale.Region
        static benin: Foundation.Locale.Region
        static bermuda: Foundation.Locale.Region
        static bhutan: Foundation.Locale.Region
        static bolivia: Foundation.Locale.Region
        static bosniaHerzegovina: Foundation.Locale.Region
        static botswana: Foundation.Locale.Region
        static bouvetIsland: Foundation.Locale.Region
        static brazil: Foundation.Locale.Region
        static britishVirginIslands: Foundation.Locale.Region
        static brunei: Foundation.Locale.Region
        static bulgaria: Foundation.Locale.Region
        static burkinaFaso: Foundation.Locale.Region
        static burundi: Foundation.Locale.Region
        static cambodia: Foundation.Locale.Region
        static cameroon: Foundation.Locale.Region
        static canada: Foundation.Locale.Region
        static canaryIslands: Foundation.Locale.Region
        static capeVerde: Foundation.Locale.Region
        static caribbeanNetherlands: Foundation.Locale.Region
        static caymanIslands: Foundation.Locale.Region
        static centralAfricanRepublic: Foundation.Locale.Region
        static ceutaMelilla: Foundation.Locale.Region
        static chad: Foundation.Locale.Region
        static chagosArchipelago: Foundation.Locale.Region
        static chile: Foundation.Locale.Region
        static chinaMainland: Foundation.Locale.Region
        static christmasIsland: Foundation.Locale.Region
        static clippertonIsland: Foundation.Locale.Region
        static cocosIslands: Foundation.Locale.Region
        static colombia: Foundation.Locale.Region
        static comoros: Foundation.Locale.Region
        static congoBrazzaville: Foundation.Locale.Region
        static congoKinshasa: Foundation.Locale.Region
        static cookIslands: Foundation.Locale.Region
        static costaRica: Foundation.Locale.Region
        static côteDIvoire: Foundation.Locale.Region
        static croatia: Foundation.Locale.Region
        static cuba: Foundation.Locale.Region
        static curaçao: Foundation.Locale.Region
        static cyprus: Foundation.Locale.Region
        static czechia: Foundation.Locale.Region
        static denmark: Foundation.Locale.Region
        static diegoGarcia: Foundation.Locale.Region
        static djibouti: Foundation.Locale.Region
        static dominica: Foundation.Locale.Region
        static dominicanRepublic: Foundation.Locale.Region
        static ecuador: Foundation.Locale.Region
        static egypt: Foundation.Locale.Region
        static elSalvador: Foundation.Locale.Region
        static equatorialGuinea: Foundation.Locale.Region
        static eritrea: Foundation.Locale.Region
        static estonia: Foundation.Locale.Region
        static eswatini: Foundation.Locale.Region
        static ethiopia: Foundation.Locale.Region
        static falklandIslands: Foundation.Locale.Region
        static faroeIslands: Foundation.Locale.Region
        static fiji: Foundation.Locale.Region
        static finland: Foundation.Locale.Region
        static france: Foundation.Locale.Region
        static frenchGuiana: Foundation.Locale.Region
        static frenchPolynesia: Foundation.Locale.Region
        static frenchSouthernTerritories: Foundation.Locale.Region
        static gabon: Foundation.Locale.Region
        static gambia: Foundation.Locale.Region
        static georgia: Foundation.Locale.Region
        static germany: Foundation.Locale.Region
        static ghana: Foundation.Locale.Region
        static gibraltar: Foundation.Locale.Region
        static greece: Foundation.Locale.Region
        static greenland: Foundation.Locale.Region
        static grenada: Foundation.Locale.Region
        static guadeloupe: Foundation.Locale.Region
        static guam: Foundation.Locale.Region
        static guatemala: Foundation.Locale.Region
        static guernsey: Foundation.Locale.Region
        static guinea: Foundation.Locale.Region
        static guineaBissau: Foundation.Locale.Region
        static guyana: Foundation.Locale.Region
        static haiti: Foundation.Locale.Region
        static heardMcdonaldIslands: Foundation.Locale.Region
        static honduras: Foundation.Locale.Region
        static hongKong: Foundation.Locale.Region
        static hungary: Foundation.Locale.Region
        static iceland: Foundation.Locale.Region
        static india: Foundation.Locale.Region
        static indonesia: Foundation.Locale.Region
        static iran: Foundation.Locale.Region
        static iraq: Foundation.Locale.Region
        static ireland: Foundation.Locale.Region
        static isleOfMan: Foundation.Locale.Region
        static israel: Foundation.Locale.Region
        static italy: Foundation.Locale.Region
        static jamaica: Foundation.Locale.Region
        static japan: Foundation.Locale.Region
        static jersey: Foundation.Locale.Region
        static jordan: Foundation.Locale.Region
        static kazakhstan: Foundation.Locale.Region
        static kenya: Foundation.Locale.Region
        static kiribati: Foundation.Locale.Region
        static kosovo: Foundation.Locale.Region
        static kuwait: Foundation.Locale.Region
        static kyrgyzstan: Foundation.Locale.Region
        static laos: Foundation.Locale.Region
        static latvia: Foundation.Locale.Region
        static lebanon: Foundation.Locale.Region
        static lesotho: Foundation.Locale.Region
        static liberia: Foundation.Locale.Region
        static libya: Foundation.Locale.Region
        static liechtenstein: Foundation.Locale.Region
        static lithuania: Foundation.Locale.Region
        static luxembourg: Foundation.Locale.Region
        static macao: Foundation.Locale.Region
        static madagascar: Foundation.Locale.Region
        static malawi: Foundation.Locale.Region
        static malaysia: Foundation.Locale.Region
        static maldives: Foundation.Locale.Region
        static mali: Foundation.Locale.Region
        static malta: Foundation.Locale.Region
        static marshallIslands: Foundation.Locale.Region
        static martinique: Foundation.Locale.Region
        static mauritania: Foundation.Locale.Region
        static mauritius: Foundation.Locale.Region
        static mayotte: Foundation.Locale.Region
        static mexico: Foundation.Locale.Region
        static micronesia: Foundation.Locale.Region
        static moldova: Foundation.Locale.Region
        static monaco: Foundation.Locale.Region
        static mongolia: Foundation.Locale.Region
        static montenegro: Foundation.Locale.Region
        static montserrat: Foundation.Locale.Region
        static morocco: Foundation.Locale.Region
        static mozambique: Foundation.Locale.Region
        static myanmar: Foundation.Locale.Region
        static namibia: Foundation.Locale.Region
        static nauru: Foundation.Locale.Region
        static nepal: Foundation.Locale.Region
        static netherlands: Foundation.Locale.Region
        static newCaledonia: Foundation.Locale.Region
        static newZealand: Foundation.Locale.Region
        static nicaragua: Foundation.Locale.Region
        static niger: Foundation.Locale.Region
        static nigeria: Foundation.Locale.Region
        static niue: Foundation.Locale.Region
        static norfolkIsland: Foundation.Locale.Region
        static northernMarianaIslands: Foundation.Locale.Region
        static northMacedonia: Foundation.Locale.Region
        static norway: Foundation.Locale.Region
        static oman: Foundation.Locale.Region
        static pakistan: Foundation.Locale.Region
        static palau: Foundation.Locale.Region
        static palestinianTerritories: Foundation.Locale.Region
        static panama: Foundation.Locale.Region
        static papuaNewGuinea: Foundation.Locale.Region
        static paraguay: Foundation.Locale.Region
        static peru: Foundation.Locale.Region
        static philippines: Foundation.Locale.Region
        static pitcairnIslands: Foundation.Locale.Region
        static poland: Foundation.Locale.Region
        static portugal: Foundation.Locale.Region
        static puertoRico: Foundation.Locale.Region
        static qatar: Foundation.Locale.Region
        static réunion: Foundation.Locale.Region
        static romania: Foundation.Locale.Region
        static russia: Foundation.Locale.Region
        static rwanda: Foundation.Locale.Region
        static saintBarthélemy: Foundation.Locale.Region
        static saintHelena: Foundation.Locale.Region
        static saintKittsNevis: Foundation.Locale.Region
        static saintLucia: Foundation.Locale.Region
        static saintMartin: Foundation.Locale.Region
        static saintPierreMiquelon: Foundation.Locale.Region
        static saintVincentGrenadines: Foundation.Locale.Region
        static samoa: Foundation.Locale.Region
        static sanMarino: Foundation.Locale.Region
        static sãoToméPríncipe: Foundation.Locale.Region
        static saudiArabia: Foundation.Locale.Region
        static senegal: Foundation.Locale.Region
        static serbia: Foundation.Locale.Region
        static seychelles: Foundation.Locale.Region
        static sierraLeone: Foundation.Locale.Region
        static singapore: Foundation.Locale.Region
        static sintMaarten: Foundation.Locale.Region
        static slovakia: Foundation.Locale.Region
        static slovenia: Foundation.Locale.Region
        static solomonIslands: Foundation.Locale.Region
        static somalia: Foundation.Locale.Region
        static southAfrica: Foundation.Locale.Region
        static southGeorgiaSouthSandwichIslands: Foundation.Locale.Region
        static southKorea: Foundation.Locale.Region
        static southSudan: Foundation.Locale.Region
        static spain: Foundation.Locale.Region
        static sriLanka: Foundation.Locale.Region
        static suriname: Foundation.Locale.Region
        static svalbardJanMayen: Foundation.Locale.Region
        static sweden: Foundation.Locale.Region
        static switzerland: Foundation.Locale.Region
        static taiwan: Foundation.Locale.Region
        static tajikistan: Foundation.Locale.Region
        static tanzania: Foundation.Locale.Region
        static thailand: Foundation.Locale.Region
        static timorLeste: Foundation.Locale.Region
        static togo: Foundation.Locale.Region
        static tokelau: Foundation.Locale.Region
        static tonga: Foundation.Locale.Region
        static trinidadTobago: Foundation.Locale.Region
        static tristanDaCunha: Foundation.Locale.Region
        static tunisia: Foundation.Locale.Region
        static turkey: Foundation.Locale.Region
        static turkmenistan: Foundation.Locale.Region
        static turksCaicosIslands: Foundation.Locale.Region
        static tuvalu: Foundation.Locale.Region
        static uganda: Foundation.Locale.Region
        static ukraine: Foundation.Locale.Region
        static unitedArabEmirates: Foundation.Locale.Region
        static unitedKingdom: Foundation.Locale.Region
        static unitedStates: Foundation.Locale.Region
        static unitedStatesOutlyingIslands: Foundation.Locale.Region
        static unitedStatesVirginIslands: Foundation.Locale.Region
        static uruguay: Foundation.Locale.Region
        static uzbekistan: Foundation.Locale.Region
        static vanuatu: Foundation.Locale.Region
        static vaticanCity: Foundation.Locale.Region
        static venezuela: Foundation.Locale.Region
        static vietnam: Foundation.Locale.Region
        static wallisFutuna: Foundation.Locale.Region
        static westernSahara: Foundation.Locale.Region
        static yemen: Foundation.Locale.Region
        static zambia: Foundation.Locale.Region
        static zimbabwe: Foundation.Locale.Region
        static world: Foundation.Locale.Region
        static latinAmerica: Foundation.Locale.Region
    }
}