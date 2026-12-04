import * as Combine from 'Combine';

export namespace Published{
    /**
     * A publisher for properties marked with the 
 attribute.
     */
    export class Publisher<Value>{
        /**
         * @paramLabel subscriber
         */
        receive<Value = S.Input, S>(subscriber: S): void;
    }
}