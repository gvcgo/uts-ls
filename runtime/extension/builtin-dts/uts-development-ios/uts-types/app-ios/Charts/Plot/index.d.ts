import * as Charts from 'Charts';

export class Plot<Content>{
    /**
     * @paramLabel content
     */
    constructor<Content>(content: (param0: void)=> Content);
}