import * as Swift from 'Swift';
import * as RealityFoundation from 'RealityFoundation';

export namespace CharacterControllerComponent{
    export class CollisionFlags{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt8);
        rawValue: Swift.UInt8
        static none: RealityFoundation.CharacterControllerComponent.CollisionFlags
        static side: RealityFoundation.CharacterControllerComponent.CollisionFlags
        static top: RealityFoundation.CharacterControllerComponent.CollisionFlags
        static bottom: RealityFoundation.CharacterControllerComponent.CollisionFlags
    }
}