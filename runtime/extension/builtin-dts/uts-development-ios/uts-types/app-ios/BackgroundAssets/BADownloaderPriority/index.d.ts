import * as Swift from 'Swift';
import * as BackgroundAssets from 'BackgroundAssets';

export class BADownloaderPriority{
    /**
     * @paramLabel _
     */
    constructor(param1: Swift.Int);
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.Int);
    rawValue: Swift.Int
    static min: BackgroundAssets.BADownloaderPriority
    static default: BackgroundAssets.BADownloaderPriority
    static max: BackgroundAssets.BADownloaderPriority
}