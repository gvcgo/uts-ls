<template>
    <q-view layout="vbox" id="scrollView">
        <q-view layout="vbox">
            <q-view layout="vbox" id="statusBox">
                <q-view layout="hbox">
                    <q-label :text="titles[0]" id="labelView"></q-label>
                    <q-label :text="tsServerStats"></q-label>
                </q-view>
                <q-view layout="hbox">
                    <q-label :text="titles[1]" id="labelView"></q-label>
                    <q-label :text="indexServerStats"></q-label>
                </q-view>
            </q-view>
            <q-group-box id="statusItemTarget" :title="titles[2]" layout="vbox" :layout-spacing="0">
                <!-- client端校验开头，分两列 -->
                <q-view layout="hbox" id="rowContainer">
                    <!-- 第一列 -->
                    <q-view layout="vbox" id="colunmContainer">
                        <q-checkbox id="platformSwitchCheckBox" v-for="(target, _) in targetFirstColumnList"
                            :text="getShowTargetText(target.targetName)" :checked="target.selected"
                            @clicked="on_platformSwitchCheckBox_clicked($event, target.targetName)" />
                        <q-view vertical-size-policy="Expanding"></q-view>
                    </q-view>
                    <!-- 第二列 -->
                    <q-view layout="vbox" id="colunmContainer">
                        <q-checkbox id="platformSwitchCheckBox" v-for="(target, _) in targetSecondColumnList"
                            :text="getShowTargetText(target.targetName)" :checked="target.selected"
                            @clicked="on_platformSwitchCheckBox_clicked($event, target.targetName)" />
                        <q-view vertical-size-policy="Expanding"></q-view>
                    </q-view>
                </q-view>
            </q-group-box>
            <q-view layout="vbox">
                <q-checkbox id="HXCheckBox" ref="openCodeBlockHighlight" :text="titles[11]" :checked="enableConditionalCompilationGraying"
                @clicked="onEnableConditionalCompilationCheckboxClicked" />
                <q-label id="ConditionalCompilationSwiftDetailLabel" :text="titles[12]"></q-label>
                <q-checkbox id="HXCheckBox" ref="enableLoadPlatformSystemApiCheckbox" :text="titles[13]" :checked="enableLoadPlatformSystemApi"
                @clicked="onEnableLoadPlatformSystemApiCheckboxClicked" />
                <!-- <q-label id="enableLoadPlatformSystemApiCheckboxDetailLabel" :visible="isCN" :text="titles[14] + titles[15]"></q-label> -->
                <q-label id="enableLoadPlatformSystemApiCheckboxDetailLabel" :text="titles[14]"></q-label>
                <q-label id="enableLoadPlatformSystemApiCheckboxDetailLabel" :text="titles[15]"></q-label>
            </q-view>
            <!-- 语法校验开头标题 -->
            <q-label id="typeCheckTitileLabel" :text="titles[3]"></q-label>
            <!-- 语法校验标签组 -->
            <q-tab id="platformTab" @currentChanged="on_platformTab_currentChanged"
                :currentIndex="platformTabCurrentIndex">
                <!-- 语法校验标签页 -->
                <q-tab-item layout="vbox" :layout-spacing="0" v-for="(target, index) in targetList"
                    :title="getShowTargetText(target.targetName)" :visible="platformTabCurrentIndex === index">
                    <q-view ref="platform_tab_item" layout="vbox" :layout-spacing="0">
                        <!-- 提示语法标签 -->
                        <q-label :visible="isCN" :text="titles[4] + titles[5]" id="tip-cn"></q-label>
                        <q-label :visible="!isCN" :text="titles[4]" id="tip-en"></q-label>
                        <q-label :visible="!isCN" :text="titles[5]" id="tip-en"></q-label>
                        <!-- client端校验开头，分两列 -->
                        <q-view layout="hbox" id="lintCheckBoxList">
                            <!-- 第一列 -->
                            <q-view layout="vbox">
                                <q-checkbox id="HXCheckBox" ref="type_check_switch" :text="titles[6]" :checked="false"
                                    typeName="uts_syntax" :targetName="target.targetName"
                                    @clicked="on_HXCheckBox_clicked($event,'uts_syntax',target.targetName)" />
                                <q-checkbox id="HXCheckBox" ref="type_check_switch" :text="titles[7]" :checked="false"
                                    typeName="uvue_tag_syntax" :targetName="target.targetName"
                                    @clicked="on_HXCheckBox_clicked($event,'uvue_tag_syntax',target.targetName)" />
                            </q-view>
                            <!-- 第二列 -->
                            <q-view layout="vbox">
                                <q-checkbox id="HXCheckBox" ref="type_check_switch" :text="titles[10]" :checked="false"
                                    typeName="uts_semantic" :targetName="target.targetName"
                                    @clicked="on_HXCheckBox_clicked($event,'uts_semantic',target.targetName)" />
                                <q-checkbox id="HXCheckBox" ref="type_check_switch" :text="titles[8]" :checked="false"
                                    typeName="css_syntax" :targetName="target.targetName"
                                    @clicked="on_HXCheckBox_clicked($event,'css_syntax',target.targetName)" />
                            </q-view>
                        </q-view>
                        <!-- uts插件开发组标题 -->
                        <q-view layout="hbox" :layout-spacing="0" style="max-height: 30px; min-height: 30px;">
                            <q-label id="UTSPluginGroupTitileLable" :text="`  ${titles[9]}`"></q-label>
                            <q-view layout="hbox" :layout-spacing="0"
                                style="background-color: #cbcbcb; max-height: 1px; min-height: 1px; margin-right: 10px;"></q-view>
                        </q-view>
                        <!-- uts插件校验开头，分两列 -->
                        <q-view layout="hbox" id="lintCheckBoxList" style="max-height: 50px; min-height: 50px;">
                            <!-- 第一列 -->
                            <q-view layout="vbox" :layout-spacing="0">
                                <q-checkbox id="HXCheckBox" ref="type_check_switch" :text="titles[6]" :checked="false"
                                    typeName="uts_plugin_syntax" :targetName="target.targetName"
                                    @clicked="on_HXCheckBox_clicked($event,'uts_plugin_syntax',target.targetName)" />
                            </q-view>
                            <!-- 第二列 -->
                            <q-view layout="vbox" :layout-spacing="0">
                                <q-checkbox id="HXCheckBox" ref="type_check_switch" :text="titles[10]" :checked="false"
                                    typeName="uts_plugin_semantic" :targetName="target.targetName"
                                    @clicked="on_HXCheckBox_clicked($event,'uts_plugin_semantic',target.targetName)" />
                            </q-view>
                        </q-view>
                        <!-- 底部放一个弹簧 -->
                        <q-view vertical-size-policy="Expanding"></q-view>
                    </q-view>
                </q-tab-item>
            </q-tab>
        </q-view>
    </q-view>
</template>

<script>
    const vscode = require("vscode");

    const uniappx_validate_settings_key = "uniappx.validate.settings";
    const enable_conditional_compilation_graying_key = "enable.conditional.compilation.graying";
    const enable_load_platform_system_api_key = "enable.load.platform.system.api";

    export default {
        data() {
            return {
                tsServerStats: "获取数据中...",
                indexServerStats: "获取数据中...",
                targetList: [{
                        targetName: "APP-ANDROID"
                    },
                    {
                        targetName: "APP-IOS"
                    },
                    {
                        targetName: "APP-HARMONY"
                    },
                    {
                        targetName: "WEB"
                    },
                    {
                        targetName: "MP-WEIXIN"
                    },
                ],
                // 保存平台校验开关当前标签页索引
                platformTabCurrentIndex: 0,
                // 保存更新的配置项
                updatedConfig: {},
                // 保存平台配置值
                platformConfigValue: {},
                // 条件编译置灰开关默认值
                // enableConditionalCompilationGraying: true
            };
        },
        computed:{
            targetFirstColumnList(){
                return this.targetList.filter((_, index) => (index + 1) % 2 !== 0);
            },
            targetSecondColumnList(){
                return this.targetList.filter((_, index) => (index + 1) % 2 === 0);
            }
        },
        mounted() {
            // 更新target相关信息，通过target更新禁用状态
            do {
                let eles = this.$refs["platform_tab_item"] || []
                // console.log("platform_tab_item_________",eles[0]);
                this.targetList.forEach((item, index) => {
                    item.selected = this.targets.includes(item.targetName);

                    // 更新校验开头是否禁用
                    let ele = eles[index];
                    ele ? ele.setAttribute("enabled", item.selected) : void 0;
                })
            } while (0)

            // 更新选中状态
            do {
                let eles = this.$refs["type_check_switch"] || []
                // console.log("type_check_switch------",eles[0]);
                // 尝试获取配置项，替换默认值，没有获取到也会有默认值
                let config = {
                    ...this.type_check_switch_default,
                    ...vscode.workspace.getConfiguration().get(uniappx_validate_settings_key) || {}
                };
                // console.log("config",config);
                eles.forEach(ele => {
                    let typeName = ele.attributes ? ele.attributes.typeName : void 0;
                    let targetName = ele.attributes ? ele.attributes.targetName : void 0;
                    if (!typeName || !targetName) {
                        return;
                    }
                    let on = config[targetName] & this.type_check_switch[typeName];
                    // console.log("typeName:",typeName,"targetName:",targetName,"on",on);
                    ele.setAttribute("checked", !!on)
                })
            } while (0)

            this.updateUi();
        },
        methods: {
            async setTsServerStatusText(text, isFail) {
                this.tsServerStats = `<span style='color:${isFail ? "red" : "green"}'>${text}</span>`;
                await this.updateUi();
            },
            async setIndexServerStatusText(text, isFail) {
                this.indexServerStats = `<span style='color:${isFail ? "red" : "green"}'>${text}</span>`;
                await this.updateUi();
            },
            getShowTargetText(target) {
                switch (target) {
                    case "APP-ANDROID":
                        return "Android";
                    case "APP-IOS":
                        return "iOS";
                    case "WEB":
                        return "Web";
                    case "MP-WEIXIN":
                        return "MP-WEIXIN";
                    case "APP-HARMONY":
                        return "Harmony";
                    default:
                        return "-";
                }
            },
            // 切换当前标签页时更新当前标签页索引
            on_platformTab_currentChanged(ele) {
                ele ? this.platformTabCurrentIndex = ele.target.currentIndex : void 0;
            },
            // 类型校验开关点击
            on_HXCheckBox_clicked(ele, typeName, targetName) {
                let checked = ele.target.checked;
                // let configName = `type.check.switch.p.${targetName}`;
                // 创建一个新config对象
                let config = {...this.updatedConfig[uniappx_validate_settings_key] || vscode.workspace.getConfiguration().get(uniappx_validate_settings_key) || this.type_check_switch_default};

                let on = config[targetName]
                // 如果是选中状态，则将当前此属性对应的配置值加添到原配置中，否则从原配置中删除当前配置
                checked ? on |= this.type_check_switch[typeName] : on &= ~this.type_check_switch[typeName]

                // 这里不直接更新到全局配置项当中，先将改变的状态保存，只有在用户点击确定后再更新配置
                // vscode.workspace.getConfiguration().update(configName, on);
                config[targetName] = on
                this.updatedConfig[uniappx_validate_settings_key] = config;
                // console.log(config);
            },
            // 平台开关点击
            on_platformSwitchCheckBox_clicked(ele, targetName) {
                let checked = ele.target.checked;

                // 更新选中数据
                let checkedIndex =  0;
                for(let item of this.targetList){
                    if (item.targetName === targetName){
                        item.selected = checked;
                        break;
                    }
                    checkedIndex++;
                }

                // 当前标签页切换到点击的平台
                // this.platformTabCurrentIndex = checkedIndex;
                // 将当前标签页内容禁用
                let tab = this.$refs["platform_tab_item"].find((_, index) => index === checkedIndex);
                tab ? tab.setAttribute("enabled", checked) : void 0;

                // 如果取消了某个平台，则将此平台修改了的值恢复到原来的设置项
                if (!checked) {
                    let config = this.updatedConfig[uniappx_validate_settings_key]
                    if(config){
                        // 保存更新后状态
                        let on = config[targetName]
                        this.platformConfigValue[targetName] = on;

                        // 重置状态
                        let setting = vscode.workspace.getConfiguration().get(uniappx_validate_settings_key) || this.type_check_switch_default;
                        config[targetName] = setting[targetName];
                        this.updatedConfig[uniappx_validate_settings_key] = config;
                    }
                }
                else{
                    // 如果有旧状态，将早状态更新回更新的配置项中
                    let on = this.platformConfigValue[targetName];
                    let config = this.updatedConfig[uniappx_validate_settings_key];
                    if(on && config){
                        config[targetName] = on;
                        this.updatedConfig[uniappx_validate_settings_key] = config;
                    }
                }
                // console.log("platformConfigValue",this.platformConfigValue);
                this.updateUi();
            },
            onEnableConditionalCompilationCheckboxClicked(ele){
                let checked = ele.target.checked;
                if(this.enableConditionalCompilationGraying == checked){
                    delete this.updatedConfig[enable_conditional_compilation_graying_key];
                }
                else{
                    this.updatedConfig[enable_conditional_compilation_graying_key] = checked;
                }
                // console.log(this.enableConditionalCompilationGraying);
                // console.log(this.updatedConfig[enable_conditional_compilation_graying_key]);
            },
            onEnableLoadPlatformSystemApiCheckboxClicked(ele){
                let checked = ele.target.checked;
                if(this.enableLoadPlatformSystemApi == checked){
                    delete this.updatedConfig[enable_load_platform_system_api_key];
                }
                else{
                    this.updatedConfig[enable_load_platform_system_api_key] = checked;
                }
            },
        },
    };
</script>

<style lang="qss">
    #statusBox {
        min-height: 70px;
        max-height: 70px;
    }

    #tip-cn {
        min-height: 12px;
        max-height: 12px;
        color: #b6b19d;
        font-size: 12px;
        margin-left: 9px;
        margin-top: 10px;
    }
    #tip-en {
        min-height: 18px;
        max-height: 18px;
        color: #b6b19d;
        font-size: 12px;
        margin-left: 9px;
        margin-top: 10px;
    }

    #labelView {
        color: #405e42;
        font-size: 13px;
    }

    #scrollView {
        width: 100%;
        /* height: 100%; */
        background: transparent;
        border: none;
    }
    #scrollView QFrame {
        width: 100%;
        background: transparent;
        border: none;
    }

    QWidget#rowContainer{
        padding-left: 15px;
        padding-top: 10px;
    }
    QWidget#colunmContainer{
        padding:0px;
        /* background-color:red; */
    }

    QCheckBox {
        font-size: 13px;
        color: #405e42;
        min-height: 15px;
        max-height: 15px;
    }
    QCheckBox::indicator::unchecked {
        image: url(:/hxui/resource/chbx.png);
    }
    QCheckBox::indicator::unchecked:hover {
        image: url(:/hxui/resource/chbx-hover.png);
    }
    QCheckBox::indicator::checked {
        image: url(:/hxui/resource/chbx-checked.png);
    }
    QCheckBox::indicator::checked:disabled {
        image: url(:/hxui/resource/chbx-checked-disable.png);
    }
    QCheckBox::indicator::unchecked:pressed,
    QCheckBox::indicator::checked:pressed {
        image: url(:/hxui/resource/chbx-pressed.png);
    }
    QCheckBox::indicator:disabled {
        image: url(:/hxui/resource/chbx.png);
    }

    QCheckBox#platformSwitchCheckBox{
        margin-top: 6px;
        margin-bottom: 6px;
    }

    QTabWidget#platformTab::pane {
        border: 1px solid #ecebe7;
    }
    QTabWidget#platformTab QTabBar::tab {
        border: 0px solid;
        padding:0 15px 0 15px ;
    }
    QTabWidget#platformTab QTabBar::tab:selected {
        border-bottom: 2px solid #42c85e;
    }
    QTabWidget#platformTab QTabBar::tab:hover:!selected {
        border-bottom: 1px solid #42c85e;
    }
    QLabel#ConditionalCompilationSwiftDetailLabel,
    QLabel#enableLoadPlatformSystemApiCheckboxDetailLabel
    {
        min-height: 18px;
        max-height: 18px;
        color: #b6b19d;
        font-size: 12px;
        margin-left: 12px;
    }
</style>
<style lang="qss" when="isWindows">
    * {
        font-family: "microsoft yahei";
        color: #405e42;
        font-size: 13px;
    }

    *:disabled {
        color: #b1b1b1;
    }

    #statusItemTarget {
        min-height: 135px;
        max-height: 135px;
    }

    #lintCheckBoxList {
        min-height: 80px;
        max-height: 80px;
        padding-left: 15px;
    }

    QLabel#typeCheckTitileLabel{
        margin-left: 7px;
    }
    QLabel#UTSPluginGroupTitileLable{
        color: #cbcbcb;
        max-width: 80px;
    }

    QTabWidget#platformTab::pane {
        background: #FFFEFA;
    }
    QTabWidget#platformTab::tab-bar {
        left: 1px;
    }
    QTabWidget#platformTab QTabBar::tab:hover:!selected {
        padding-bottom: 3px;
    }
</style>
<style lang="qss" when="isMac">
    #statusItemTarget {
        min-height: 125px;
        max-height: 125px;
    }

    #scrollView QFrame {
        width: 100%;
        background: transparent;
        border: none;
    }

    #lintCheckBoxList {
        min-height: 90px;
        max-height: 90px;
        padding-left: 15px;
        margin-top: -20px;
    }

    QLabel#typeCheckTitileLabel{
        margin-left: 3px;
    }
    QLabel#UTSPluginGroupTitileLable{
        color: #cbcbcb;
        max-width: 70px;
    }

    QTabWidget#platformTab::pane {
        border-radius: 5px;
        background: #f7f6f2;
    }
    QTabWidget#platformTab::tab-bar {
        left: 2.5px;
    }
</style>

