<template>

    <el-dialog v-model="visible" title="新增部门" width="50%" style="padding-right: 50px;">
        <el-form label-width="100px" style="padding: 10px 45px 10px 0px;">

            <el-form-item label="部门名称">
                <el-input v-model="data.d_name" placeholder="请输入部门名称" clearable></el-input>
            </el-form-item>

            <el-form-item label="部门备注">
                <el-input text="textarea" v-model="data.d_remark" placeholder="请输入部门备注" clearable></el-input>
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
    d_name: '', // 部门名称
    d_remark: '', // 部门备注
}); // 新增部门数据

const execAdd = async() => {
    // 执行新增部门操作
    await req.post('/info/dep', data); // 调用服务端接口新增部门
    emit('add-ok'); // 触发父组件的事件，表示新增成功
    data.d_name = ''; // 清空部门名称
    data.d_remark = ''; // 清空部门备注
    visible.value = false; // 关闭对话框
    ElMessage.success('新增部门成功'); // 显示成功消息

};

defineExpose({
    open
});
</script >
<style scoped>
</style>