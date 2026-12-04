import * as Swift from 'Swift';
import * as Elements from 'Elements';

export namespace Entity{
    export namespace ChildCollection{
        export class IndexingIterator<Elements>{
            next<Elements>(): Elements.Element;
        }
    }
}