import * as Swift from 'Swift';
import * as SensorKit from 'SensorKit';

export namespace SRDeviceUsageReport{
    /**
     * Categories of apps or websites that the user uses.
     */
    export class CategoryKey{
        /**
         * Creates a new category.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * An app category for gaming.
         */
        static games: SensorKit.SRDeviceUsageReport.CategoryKey
        /**
         * An app category for doing business. 
         */
        static business: SensorKit.SRDeviceUsageReport.CategoryKey
        /**
         * An app category for weather.
         */
        static weather: SensorKit.SRDeviceUsageReport.CategoryKey
        /**
         * An app category for utilities.
         */
        static utilities: SensorKit.SRDeviceUsageReport.CategoryKey
        /**
         * An app category for travel.
         */
        static travel: SensorKit.SRDeviceUsageReport.CategoryKey
        /**
         * An app category for sports.
         */
        static sports: SensorKit.SRDeviceUsageReport.CategoryKey
        /**
         * An app category for social networking.
         */
        static socialNetworking: SensorKit.SRDeviceUsageReport.CategoryKey
        /**
         * An app category for reference.
         */
        static reference: SensorKit.SRDeviceUsageReport.CategoryKey
        /**
         * An app category for productivity.
         */
        static productivity: SensorKit.SRDeviceUsageReport.CategoryKey
        /**
         * An app category for photography and film.
         */
        static photoAndVideo: SensorKit.SRDeviceUsageReport.CategoryKey
        /**
         * An app category for news.
         */
        static news: SensorKit.SRDeviceUsageReport.CategoryKey
        /**
         * An app category for navigation.
         */
        static navigation: SensorKit.SRDeviceUsageReport.CategoryKey
        /**
         * An app category for music.
         */
        static music: SensorKit.SRDeviceUsageReport.CategoryKey
        /**
         * An app category for lifestyle.
         */
        static lifestyle: SensorKit.SRDeviceUsageReport.CategoryKey
        /**
         * An app category for health and fitness.
         */
        static healthAndFitness: SensorKit.SRDeviceUsageReport.CategoryKey
        /**
         * An app category for finance.
         */
        static finance: SensorKit.SRDeviceUsageReport.CategoryKey
        /**
         * An app category for entertainment.
         */
        static entertainment: SensorKit.SRDeviceUsageReport.CategoryKey
        /**
         * An app category for learning.
         */
        static education: SensorKit.SRDeviceUsageReport.CategoryKey
        /**
         * An app category for reading books.
         */
        static books: SensorKit.SRDeviceUsageReport.CategoryKey
        /**
         * An app category for healthcare.
         */
        static medical: SensorKit.SRDeviceUsageReport.CategoryKey
        /**
         * An app category for Apple News.
         */
        static newsstand: SensorKit.SRDeviceUsageReport.CategoryKey
        /**
         * An app category for reading catalogs.
         */
        static catalogs: SensorKit.SRDeviceUsageReport.CategoryKey
        /**
         * An app category for children.
         */
        static kids: SensorKit.SRDeviceUsageReport.CategoryKey
        /**
         * An app category for miscellaneous apps.
         */
        static miscellaneous: SensorKit.SRDeviceUsageReport.CategoryKey
        /**
         * An app category for dining.
         */
        static foodAndDrink: SensorKit.SRDeviceUsageReport.CategoryKey
        /**
         * An app category for creating apps.
         */
        static developerTools: SensorKit.SRDeviceUsageReport.CategoryKey
        /**
         * An app category for graphic design.
         */
        static graphicsAndDesign: SensorKit.SRDeviceUsageReport.CategoryKey
        /**
         * An app category for shopping.
         */
        static shopping: SensorKit.SRDeviceUsageReport.CategoryKey
        /**
         * An app category for stickers.
         */
        static stickers: SensorKit.SRDeviceUsageReport.CategoryKey
    }
}