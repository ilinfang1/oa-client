<template>

    <el-dialog v-model="visible" title="修改角色" width="50%" style="padding-right: 50px;">
        <el-form label-width="100px" style="padding: 10px 45px 10px 0px;">

            <el-form-item label="角色名称">
                <el-input v-model="data.ro_name" placeholder="请输入角色名称" clearable></el-input>
            </el-form-item>

            

            
        </el-form>
        <template #footer>
            <el-button type="primary" @click="execUpd">确认修改</el-button>
            <el-button @click="visible = false">取消</el-button>

        </template>

    </el-dialog>

</template>

<script setup>
import { ref, reactive } from 'vue';
import { ElMessage } from 'element-plus';
import req from '@/request'; // 引入异步访问服务端接口的封装对象


const emit = defineEmits(['upd-ok']); // 定义组件的事件

const visible = ref(false); // 控制对话框的显示与隐藏
const open=(row)=>{
    data.ro_id = row.ro_id; // 设置角色编号
    data.ro_name = row.ro_name; // 设置角色名称

    visible.value=true;
}

const data = reactive({
    ro_id: '', // 角色编号
    ro_name: '', // 角色名称

}); // 新增角色数据

const execUpd = async() => {
    // 执行新增角色操作
    await req.put('/security/role', data); // 调用服务端接口新增角色
    emit('upd-ok'); // 触发父组件的事件，表示新增成功
    data.ro_name = ''; // 清空角色名称
    
    visible.value = false; // 关闭对话框
    ElMessage.success('修改角色成功'); // 显示成功消息

};

defineExpose({
    open
});
</script >
<style scoped>
</style>