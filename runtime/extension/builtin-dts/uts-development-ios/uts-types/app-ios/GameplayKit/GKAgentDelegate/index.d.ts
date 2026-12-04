import * as GameplayKit from 'GameplayKit';

/**
 * Implement this protocol to synchronize the state of an agent with its visual representation in your game.
 */
export interface GKAgentDelegate<GKAgentDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that an agent is about to perform its next simulation step.
     * @paramLabel _
     */
    agentWillUpdate<GKAgentDelegate>(param1: GameplayKit.GKAgent): void;
    /**
     * Tells the delegate that an agent has just performed a simulation step.
     * @paramLabel _
     */
    agentDidUpdate<GKAgentDelegate>(param1: GameplayKit.GKAgent): void;
}