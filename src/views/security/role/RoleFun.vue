<template>

    <el-dialog v-model="visible" :title="`NO.${currentRole.ro_id}#角色[${currentRole.ro_name}]的权限`" width="60%" >
        
        <div>
            <el-card v-for="mainFun in funList":key=mainFun.menuId style="margin-bottom: 10px;" >
                <template #header>
                    
                    <div style="font-weight: bold;color: #666;">
                        {{ mainFun.menuName }}
                    </div>
                </template>
                <div style="display: flex;align-items: center;">
                    <div v-for="subFun in mainFun.children":key=subFun.menuId style="margin-right: 20px;">
                        <el-switch v-model="subFun.checked" style="vertical-align: middle;" ></el-switch>
                        <label style="margin-left: 6px;vertical-align: middle;">{{ subFun.menuName }}</label>
                    </div>
                </div>

            </el-card>
        </div>

        <template #footer>
            <el-button type="primary" @click="execUpdFuns">确认修改</el-button>
            <el-button @click="visible = false">取消</el-button>

        </template>

    </el-dialog>

</template>

<script setup>
import { ref, reactive } from 'vue';
import { ElMessage } from 'element-plus';
import req from '@/request'; // 引入异步访问服务端接口的封装对象






const visible = ref(false); // 控制对话框的显示与隐藏

const currentRole= ref({}); // 当前角色信息
const open=async(row)=>{
    currentRole.value = row; // 设置当前角色信息
    //向服务端发送请求，获得当前角色所拥有的所有权限编号
    const res = await req.get('/security/role/fun/'+row.ro_id);
    const currentRoleFunIds = res.data;//当前角色所拥有的权限

    //遍历所有子权限，如果权限编号在角色所拥有的权限编号中存在，则当前权限的checked设置为true，fanzi
    funList.value.forEach(main => {
        main.children.forEach(sub=>{
            if(currentRoleFunIds.find(funId=>funId===sub.menuId)){
                sub.checked=true;
            }else{
                sub.checked=false;
            }
            })
        
    });
    visible.value=true;
}

const funList=  ref([]); // 所有权限列表
const getFunList = async () => {
    // 获取所有权限列表
    const res = await req.get('/security/role/fun');
    funList.value = res.data; // 设置权限列表
};

getFunList(); // 初始化获取权限列表

const execUpdFuns =

defineExpose({
    open
});
</script >
<style scoped>
</style>