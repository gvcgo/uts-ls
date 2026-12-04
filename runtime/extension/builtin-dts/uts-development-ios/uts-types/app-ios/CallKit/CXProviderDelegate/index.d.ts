import * as Swift from 'Swift';
import * as CallKit from 'CallKit';

/**
 * A collection of methods that are called by a telephony provider object.
 */
export interface CXProviderDelegate<CXProviderDelegate> extends NSObjectProtocol{
    /**
     * Called when the provider is reset.
     * @paramLabel _
     */
    providerDidReset<CXProviderDelegate>(param1: CallKit.CXProvider): void;
    /**
     * Called when the provider begins.
     * @paramLabel _
     */
    providerDidBegin<CXProviderDelegate>(param1: CallKit.CXProvider): void;
    /**
     * Called when the provider’s audio session is deactivated.
     * @paramLabel _
     * @paramLabel execute
     */
    provider<CXProviderDelegate>(param1: CallKit.CXProvider, execute: CallKit.CXTransaction): Swift.Bool;
    /**
     * Called when the provider’s audio session is deactivated.
     * @paramLabel _
     * @paramLabel perform
     */
    provider<CXProviderDelegate>(param1: CallKit.CXProvider, perform: CallKit.CXStartCallAction): void;
    /**
     * Called when the provider’s audio session is deactivated.
     * @paramLabel _
     * @paramLabel perform
     */
    provider<CXProviderDelegate>(param1: CallKit.CXProvider, perform: CallKit.CXAnswerCallAction): void;
    /**
     * Called when the provider’s audio session is deactivated.
     * @paramLabel _
     * @paramLabel perform
     */
    provider<CXProviderDelegate>(param1: CallKit.CXProvider, perform: CallKit.CXEndCallAction): void;
    /**
     * Called when the provider’s audio session is deactivated.
     * @paramLabel _
     * @paramLabel perform
     */
    provider<CXProviderDelegate>(param1: CallKit.CXProvider, perform: CallKit.CXSetHeldCallAction): void;
    /**
     * Called when the provider’s audio session is deactivated.
     * @paramLabel _
     * @paramLabel perform
     */
    provider<CXProviderDelegate>(param1: CallKit.CXProvider, perform: CallKit.CXSetMutedCallAction): void;
    /**
     * Called when the provider’s audio session is deactivated.
     * @paramLabel _
     * @paramLabel perform
     */
    provider<CXProviderDelegate>(param1: CallKit.CXProvider, perform: CallKit.CXSetGroupCallAction): void;
    /**
     * Called when the provider’s audio session is deactivated.
     * @paramLabel _
     * @paramLabel perform
     */
    provider<CXProviderDelegate>(param1: CallKit.CXProvider, perform: CallKit.CXPlayDTMFCallAction): void;
    /**
     * Called when the provider’s audio session is deactivated.
     * @paramLabel _
     * @paramLabel timedOutPerforming
     */
    provider<CXProviderDelegate>(param1: CallKit.CXProvider, timedOutPerforming: CallKit.CXAction): void;
}