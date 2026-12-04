import * as Combine from 'Combine';
import * as RealityKit from 'RealityKit';

export namespace Scene{
    export class Publisher<E>{
        /**
         * @paramLabel subscriber
         */
        receive<E = S.Input, S>(subscriber: S): void;
    }
}