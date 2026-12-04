import CertPathParameters from '../../../java/security/cert/CertPathParameters';
import CertPathBuilderSpi from '../../../java/security/cert/CertPathBuilderSpi';
import CertPathChecker from '../../../java/security/cert/CertPathChecker';
import CertPathBuilderResult from '../../../java/security/cert/CertPathBuilderResult';
import Class from '../../../java/lang/Class';
import Provider from '../../../java/security/Provider';
export default class CertPathBuilder {
    public static class: Class<CertPathBuilder>;
    protected constructor(param0: CertPathBuilderSpi, param1: Provider, param2: string);
    public getProvider(): Provider;
    public getRevocationChecker(): CertPathChecker;
    public build(param0: CertPathParameters): CertPathBuilderResult;
    public getAlgorithm(): string;
    public static getInstance(param0: string, param1: Provider): CertPathBuilder;
    public static getInstance(param0: string, param1: string): CertPathBuilder;
    public static getDefaultType(): string;
    public static getInstance(param0: string): CertPathBuilder;
}
