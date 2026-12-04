import * as ObjectiveC from 'ObjectiveC';
import * as GameplayKit from 'GameplayKit';
import * as Swift from 'Swift';

/**
 * An AI that chooses moves in turn-based games using a 
 strategy.
 */
export class GKMonteCarloStrategist extends ObjectiveC.NSObject{
    /**
     * The maximum number of game model states the strategist will examine when searching for a move.
     */
    budget: Swift.Int
    /**
     * A value that influences whether the strategist searches more broadly or more deeply for winning game model states.
     */
    explorationParameter: Swift.Int
    constructor();
}