import CertPathParameters from '../../../java/security/cert/CertPathParameters';
import CertPathChecker from '../../../java/security/cert/CertPathChecker';
import Class from '../../../java/lang/Class';
import CertPath from '../../../java/security/cert/CertPath';
import CertPathValidatorSpi from '../../../java/security/cert/CertPathValidatorSpi';
import CertPathValidatorResult from '../../../java/security/cert/CertPathValidatorResult';
import Provider from '../../../java/security/Provider';
export default class CertPathValidator {
    public static class: Class<CertPathValidator>;
    protected constructor(param0: CertPathValidatorSpi, param1: Provider, param2: string);
    public getProvider(): Provider;
    public getRevocationChecker(): CertPathChecker;
    public validate(param0: CertPath, param1: CertPathParameters): CertPathValidatorResult;
    public getAlgorithm(): string;
    public static getInstance(param0: string, param1: string): CertPathValidator;
    public static getDefaultType(): string;
    public static getInstance(param0: string): CertPathValidator;
    public static getInstance(param0: string, param1: Provider): CertPathValidator;
}
