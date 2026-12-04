import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A specialized error that may be recoverable by presenting several potential recovery options to the user.
 */
export interface RecoverableError<RecoverableError> extends Error, Sendable{
    /**
     * Provides a set of possible recovery options to present to the user.
     */
    recoveryOptions: Swift.String[]
    /**
     * Attempt to recover from this error when the user selected the option at the given index. Returns true to indicate successful recovery, and false otherwise.
     * @paramLabel optionIndex
     * @paramLabel resultHandler
     */
    attemptRecovery<RecoverableError>(optionIndex: Swift.Int, resultHandler: (param0: (Swift.Bool))=> void): void;
    /**
     * Attempt to recover from this error when the user selected the option at the given index. Returns true to indicate successful recovery, and false otherwise.
     * @paramLabel optionIndex
     */
    attemptRecovery<RecoverableError>(optionIndex: Swift.Int): Swift.Bool;
    /**
     * Attempt to recover from this error when the user selected the option at the given index. Returns true to indicate successful recovery, and false otherwise.
     * @paramLabel optionIndex
     * @paramLabel resultHandler
     */
    attemptRecovery<RecoverableError>(optionIndex: Swift.Int, resultHandler: (param0: (Swift.Bool))=> void): void;
}