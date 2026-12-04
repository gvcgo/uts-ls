import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRActionsCommandBits{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt16);
    rawValue: Swift.UInt16
    static instantAction: Matter.MTRActionsCommandBits
    static instantActionWithTransition: Matter.MTRActionsCommandBits
    static startAction: Matter.MTRActionsCommandBits
    static startActionWithDuration: Matter.MTRActionsCommandBits
    static stopAction: Matter.MTRActionsCommandBits
    static pauseAction: Matter.MTRActionsCommandBits
    static pauseActionWithDuration: Matter.MTRActionsCommandBits
    static resumeAction: Matter.MTRActionsCommandBits
    static enableAction: Matter.MTRActionsCommandBits
    static enableActionWithDuration: Matter.MTRActionsCommandBits
    static disableAction: Matter.MTRActionsCommandBits
    static disableActionWithDuration: Matter.MTRActionsCommandBits
}