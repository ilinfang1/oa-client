<template>

    <el-dialog v-model="visible" title="新增员工" width="50%" style="padding-right: 50px;">
        <el-form label-width="100px" style="padding: 10px 45px 10px 0px;">

            <el-form-item label="姓名">
                <el-input v-model="data.e_name" placeholder="输入姓名" clearable></el-input>
            </el-form-item>
            <el-form-item label="性别">
                <el-select v-model="data.e_sex" placeholder="选择性别">
                    <!-- <el-option label="全部" value=""></el-option> -->
                    <el-option label="男" :value="1"></el-option>
                    <el-option label="女" :value="2"></el-option>
                </el-select>
            </el-form-item>
            <el-form-item label="出生日期">
                <el-date-picker v-model="data.e_birth" type="date" value-format="YYYY-MM-DD" placeholder="请选择出生日期"
                    style="width: 100%;" clearable></el-date-picker>
            </el-form-item>

            <el-form-item label="部门">
                <el-select v-model="data.d_id" placeholder="选择部门" style="width: 120px;" clearable>
                    <!-- <el-option label="全部" value=""></el-option> -->
                    <el-option v-for="item in depList" :key="item.d_id" :label="item.d_name"
                        :value="item.d_id"></el-option>
                </el-select>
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

const depList = ref([]); // 存储部门列表

const open = (_depList) => {
    depList.value = _depList; // 接收父组件传递的部门列表
    visible.value = true;
}

const data = reactive({
    e_name: '', // 员工名称
    e_sex: '', // 员工备注
    e_birth: '', // 员工出生日期
    d_id: '', // 员工部门ID


}); // 新增员工数据

const execAdd = async () => {
    // 执行新增员工操作
    await req.post('/info/emp', data); // 调用服务端接口新增员工
    emit('add-ok'); // 触发父组件的事件，表示新增成功
    data.e_name = ''; // 清空员工名称
    data.e_sex = ''; // 清空员工性别
    data.e_birth = ''; // 清空员工出生日期
    data.d_id = ''; // 清空员工部门ID
    // 关闭对话框并显示成功消息
    visible.value = false; // 关闭对话框
    ElMessage.success('新增员工成功'); // 显示成功消息

};

defineExpose({
    open
});
</script>
<style scoped></style>