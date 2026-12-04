import Collection from '../../../../java/util/Collection';
import Class from '../../../../java/lang/Class';
import SearchSpec from '../../../../android/app/appsearch/SearchSpec';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public addFilterNamespaces(param0: string[]): Builder;
    public addFilterPackageNames(param0: string[]): Builder;
    public addFilterNamespaces(param0: Collection<any>): Builder;
    public setSnippetCount(param0: number): Builder;
    public addProjection(param0: string, param1: Collection<any>): Builder;
    public setRankingStrategy(param0: number): Builder;
    public setTermMatch(param0: number): Builder;
    public setResultGrouping(param0: number, param1: number): Builder;
    public build(): SearchSpec;
    public addFilterSchemas(param0: Collection<any>): Builder;
    public addFilterPackageNames(param0: Collection<any>): Builder;
    public setMaxSnippetSize(param0: number): Builder;
    public setOrder(param0: number): Builder;
    public setSnippetCountPerProperty(param0: number): Builder;
    public addFilterSchemas(param0: string[]): Builder;
    public setResultCountPerPage(param0: number): Builder;
}
