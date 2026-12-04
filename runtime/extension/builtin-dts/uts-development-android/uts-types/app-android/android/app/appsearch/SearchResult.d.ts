import List from '../../../java/util/List';
import Builder from '../../../android/app/appsearch/SearchResult/Builder';
import MatchRange from '../../../android/app/appsearch/SearchResult/MatchRange';
import Class from '../../../java/lang/Class';
import GenericDocument from '../../../android/app/appsearch/GenericDocument';
import MatchInfo from '../../../android/app/appsearch/SearchResult/MatchInfo';
export default class SearchResult {
    public static class: Class<SearchResult>;
    static MatchInfo: typeof MatchInfo;
    static Builder: typeof Builder;
    static MatchRange: typeof MatchRange;
    public constructor();
    public getMatchInfos(): List<any>;
    public getDatabaseName(): string;
    public getRankingSignal(): number;
    public getGenericDocument(): GenericDocument;
    public getPackageName(): string;
}
