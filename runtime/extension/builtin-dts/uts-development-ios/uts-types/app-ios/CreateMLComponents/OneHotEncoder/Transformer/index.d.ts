import * as CreateMLComponents from 'CreateMLComponents';
import * as Swift from 'Swift';

export namespace OneHotEncoder{
    export class Transformer<Category>{
        categories: Swift.Set
        /**
         * @paramLabel categories
         */
        constructor<Category>(categories: Swift.Set);
        /**
         * @paramLabel to
         * @paramLabel eventHandler
         */
        applied<Category>(to: Category, eventHandler: (param0: (CreateMLComponents.Event))=> void): Swift.Int[];
        /**
         * @paramLabel _
         * @paramLabel eventHandler
         */
        applied<Category, S>(param1: S, eventHandler: (param0: (CreateMLComponents.Event))=> void): Swift.Int[][];
        /**
         * @paramLabel at
         */
        category<Category>(at: Swift.Int): Category;
        debugDescription: Swift.String
        /**
         * @paramLabel to
         */
        encode<Category>(to: Swift.Encoder): void;
        /**
         * @paramLabel from
         */
        constructor<Category>(from: Swift.Decoder);
    }
}