<template>

    <el-dialog v-model="visible" title="修改部门" width="50%" style="padding-right: 50px;">
        <el-form label-width="100px" style="padding: 10px 45px 10px 0px;">

            <el-form-item label="部门名称">
                <el-input v-model="data.d_name" placeholder="请输入部门名称" clearable></el-input>
            </el-form-item>

            <el-form-item label="部门备注">
                <el-input text="textarea" v-model="data.d_remark" placeholder="请输入部门备注" clearable></el-input>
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
import { da } from 'element-plus/es/locales.mjs';

const emit = defineEmits(['upd-ok']); // 定义组件的事件

const visible = ref(false); // 控制对话框的显示与隐藏
const open=(row)=>{
    data.d_id = row.d_id; // 设置部门编号
    data.d_name = row.d_name; // 设置部门名称
    data.d_remark = row.d_remark; // 设置部门备注
    visible.value=true;
}

const data = reactive({
    d_id: '', // 部门编号
    d_name: '', // 部门名称
    d_remark: '', // 部门备注
}); // 新增部门数据

const execUpd = async() => {
    // 执行新增部门操作
    await req.put('/info/dep', data); // 调用服务端接口新增部门
    emit('upd-ok'); // 触发父组件的事件，表示新增成功
    data.d_name = ''; // 清空部门名称
    data.d_remark = ''; // 清空部门备注
    visible.value = false; // 关闭对话框
    ElMessage.success('修改部门成功'); // 显示成功消息

};

defineExpose({
    open
});
</script >
<style scoped>
</style>