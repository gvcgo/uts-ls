import List from '../../../java/util/List';
import Builder from '../../../java/security/KeyStore/Builder';
import ManagerFactoryParameters from '../../../javax/net/ssl/ManagerFactoryParameters';
import Class from '../../../java/lang/Class';
export default class KeyStoreBuilderParameters implements ManagerFactoryParameters {
    public static class: Class<KeyStoreBuilderParameters>;
    public constructor(param0: Builder);
    public constructor(param0: List<any>);
    public getParameters(): List<any>;
}
