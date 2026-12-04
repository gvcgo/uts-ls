import * as CryptoTokenKit from 'CryptoTokenKit';

/**
 * The interface implemented by a Smart Card user interaction delegate to handle user interaction events.
 */
export interface TKSmartCardUserInteractionDelegate<TKSmartCardUserInteractionDelegate>{
    /**
     * Tells the delegate that a valid character has been entered.
     * @paramLabel in
     */
    characterEntered<TKSmartCardUserInteractionDelegate>(_in: CryptoTokenKit.TKSmartCardUserInteraction): void;
    /**
     * Tells the delegate that a correction key has been pressed.
     * @paramLabel in
     */
    correctionKeyPressed<TKSmartCardUserInteractionDelegate>(_in: CryptoTokenKit.TKSmartCardUserInteraction): void;
    /**
     * Tells the delegate that the validation key has been pressed, indicating the end of PIN entry.
     * @paramLabel in
     */
    validationKeyPressed<TKSmartCardUserInteractionDelegate>(_in: CryptoTokenKit.TKSmartCardUserInteraction): void;
    /**
     * Tells the delegate that an invalid character has been entered.
     * @paramLabel in
     */
    invalidCharacterEntered<TKSmartCardUserInteractionDelegate>(_in: CryptoTokenKit.TKSmartCardUserInteraction): void;
    /**
     * Tells the delegate that the old PIN needs to be entered.
     * @paramLabel in
     */
    oldPINRequested<TKSmartCardUserInteractionDelegate>(_in: CryptoTokenKit.TKSmartCardUserInteraction): void;
    /**
     * Tells the delegate that the new PIN needs to be entered.
     * @paramLabel in
     */
    newPINRequested<TKSmartCardUserInteractionDelegate>(_in: CryptoTokenKit.TKSmartCardUserInteraction): void;
    /**
     * Tells the delegate that the new PIN needs to be re-entered for confirmation.
     * @paramLabel in
     */
    newPINConfirmationRequested<TKSmartCardUserInteractionDelegate>(_in: CryptoTokenKit.TKSmartCardUserInteraction): void;
}