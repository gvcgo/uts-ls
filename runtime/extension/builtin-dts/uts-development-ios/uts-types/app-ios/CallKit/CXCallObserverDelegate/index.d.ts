import * as CallKit from 'CallKit';

/**
 * A collection of methods that are called by a call observer object when a call changes state.
 */
export interface CXCallObserverDelegate<CXCallObserverDelegate> extends NSObjectProtocol{
    /**
     * Called when a call is changed.
     * @paramLabel _
     * @paramLabel callChanged
     */
    callObserver<CXCallObserverDelegate>(param1: CallKit.CXCallObserver, callChanged: CallKit.CXCall): void;
}