/**
 * The actions a data provider can take on a filter flow.
 */
export enum NEFilterAction{
    invalid,
    allow,
    drop,
    remediate,
    filterData,
}