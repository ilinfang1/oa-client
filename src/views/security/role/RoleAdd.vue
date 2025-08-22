<template>

    <el-dialog v-model="visible" title="新增角色" width="50%" style="padding-right: 50px;">
        <el-form label-width="100px" style="padding: 10px 45px 10px 0px;">

            <el-form-item label="角色名称">
                <el-input v-model="data.ro_name" placeholder="请输入角色名称" clearable></el-input>
            </el-form-item>

            

            
        </el-form>
        <template #footer>
            <el-button type="primary" @click="execAdd">确认新增</el-button>
            <el-button @click="visible = false">取消</el-button>

        </template>

    </el-dialog>

</template>

<script setup>
import { ref, reactive } from 'vue';
import { ElMessage } from 'element-plus';
import req from '@/request'; // 引入异步访问服务端接口的封装对象
import { da } from 'element-plus/es/locales.mjs';

const emit = defineEmits(['add-ok']); // 定义组件的事件

const visible = ref(false); // 控制对话框的显示与隐藏
const open=()=>{
    visible.value=true;
}

const data = reactive({
    ro_name: '', // 角色名称
    
}); // 新增角色数据

const execAdd = async() => {
    // 执行新增角色操作
    await req.post('/security/role', data); // 调用服务端接口新增角色
    emit('add-ok'); // 触发父组件的事件，表示新增成功
    data.ro_name = ''; // 清空角色名称
    
    visible.value = false; // 关闭对话框
    ElMessage.success('新增角色成功'); // 显示成功消息

};

defineExpose({
    open
});
</script >
<style scoped>
</style>