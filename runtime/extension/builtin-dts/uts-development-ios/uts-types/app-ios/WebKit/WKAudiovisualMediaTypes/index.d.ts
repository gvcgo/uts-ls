import * as Swift from 'Swift';
import * as WebKit from 'WebKit';

export class WKAudiovisualMediaTypes{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    static audio: WebKit.WKAudiovisualMediaTypes
    static video: WebKit.WKAudiovisualMediaTypes
    static all: WebKit.WKAudiovisualMediaTypes
}