export * from "./CoarseConversionValue"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as StoreKit from 'StoreKit';

/**
 * A class that validates advertisement-driven app installations.
 */
export class SKAdNetwork extends ObjectiveC.NSObject{
    /**
     * Indicates that your app is presenting a view-through ad to the user.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    static startImpression(param1: StoreKit.SKAdImpression, completionHandler: (param0: (Error))=> void): void;
    /**
     * Indicates that your app is presenting a view-through ad to the user.
     * @paramLabel _
     */
    static startImpression(param1: StoreKit.SKAdImpression): void;
    /**
     * Indicates that your app is no longer presenting a view-through ad to the user.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    static endImpression(param1: StoreKit.SKAdImpression, completionHandler: (param0: (Error))=> void): void;
    /**
     * Indicates that your app is no longer presenting a view-through ad to the user.
     * @paramLabel _
     */
    static endImpression(param1: StoreKit.SKAdImpression): void;
    /**
     * Verifies the first launch of an app installed as a result of an ad.
     */
    static registerAppForAdNetworkAttribution(): void;
    /**
     * Updates the conversion value and verifies the first launch of an app installed as a result of an ad.
     * @paramLabel _
     */
    static updateConversionValue(param1: Swift.Int): void;
    /**
     * Verifies the first launch of an advertised app and on subsequent calls, updates the conversion value or calls a completion hander if the update fails.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    static updatePostbackConversionValue(param1: Swift.Int, completionHandler: (param0: (Error))=> void): void;
    /**
     * Verifies the first launch of an advertised app and on subsequent calls, updates the conversion value or calls a completion hander if the update fails.
     * @paramLabel _
     */
    static updatePostbackConversionValue(param1: Swift.Int): void;
    /**
     * Verifies the first launch of an advertised app and on subsequent calls, updates the conversion value or calls a completion hander if the update fails.
     * @paramLabel _
     * @paramLabel coarseValue
     * @paramLabel completionHandler
     */
    static updatePostbackConversionValue(param1: Swift.Int, coarseValue: StoreKit.SKAdNetwork.CoarseConversionValue, completionHandler: (param0: (Error))=> void): void;
    /**
     * Verifies the first launch of an advertised app and on subsequent calls, updates the conversion value or calls a completion hander if the update fails.
     * @paramLabel _
     * @paramLabel coarseValue
     */
    static updatePostbackConversionValue(param1: Swift.Int, coarseValue: StoreKit.SKAdNetwork.CoarseConversionValue): void;
    /**
     * Verifies the first launch of an advertised app and on subsequent calls, updates the conversion value or calls a completion hander if the update fails.
     * @paramLabel _
     * @paramLabel coarseValue
     * @paramLabel lockWindow
     * @paramLabel completionHandler
     */
    static updatePostbackConversionValue(param1: Swift.Int, coarseValue: StoreKit.SKAdNetwork.CoarseConversionValue, lockWindow: Swift.Bool, completionHandler: (param0: (Error))=> void): void;
    /**
     * Verifies the first launch of an advertised app and on subsequent calls, updates the conversion value or calls a completion hander if the update fails.
     * @paramLabel _
     * @paramLabel coarseValue
     * @paramLabel lockWindow
     */
    static updatePostbackConversionValue(param1: Swift.Int, coarseValue: StoreKit.SKAdNetwork.CoarseConversionValue, lockWindow: Swift.Bool): void;
    constructor();
}