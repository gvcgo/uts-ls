export * from "./Iterator"

import * as RealityFoundation from 'RealityFoundation';

export class QueryResult<Element>{
    makeIterator<Element>(): RealityFoundation.QueryResult;
}