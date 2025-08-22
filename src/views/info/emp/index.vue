<template>

    <el-form :inline="true"  :model="query"  >

        <el-form-item label="员工部门">
            <el-select v-model="query.d_id" placeholder="请选择员工部门" style="width: 120px;" clearable @change="getPage(1)">
                <el-option label="全部" value=""></el-option>
                <el-option v-for="item in depList" :key="item.d_id" :label="item.d_name" :value="item.d_id"></el-option>
            </el-select>
        </el-form-item>
        
        <el-form-item label="员工状态">
            <el-select v-model="query.e_status" placeholder="请选择员工状态" style="width: 90px;" clearable @change="getPage(1)">
                <el-option label="全部" value=""></el-option>
                <el-option v-for="(item, status) in statusMap" :key="status" :label="item.text" :value="status"></el-option>
            </el-select>
        </el-form-item>
        <el-form-item label="性别">
            <el-select v-model="query.e_sex" placeholder="请选择员工性别" style="width: 60px;" clearable @change="getPage(1)">
                <el-option label="全部" value=""></el-option>
                <el-option label="男":value="1"></el-option>
                <el-option label="女" value="2"></el-option>
            </el-select>
        </el-form-item>
        <el-form-item label="工号">
            
                <el-input v-model="query.e_id"></el-input>
            
        </el-form-item>
        <el-form-item label="姓名">
            
                <el-input v-model="query.e_name"></el-input>
            
        </el-form-item>
        <el-form-item label="出生日期">
            
                <el-clo :span="11" >
                    <el-date-picker v-model="query.e_birth_start" type="date" value="YYYY-MM-DD" placeholder="开始日期" style="width: 100%;" clearable @change="getPage(1)"></el-date-picker>
                </el-clo>
                <el-clo :span="2" style="text-align: center;">至</el-clo>
                <el-clo :span="11" >
                    <el-date-picker v-model="query.e_birth_end" type="date" value="YYYY-MM-DD" placeholder="截至日期" style="width: 100%;" clearable @change="getPage(1)"></el-date-picker>
                </el-clo>
                    
            
        </el-form-item>

        

        <el-form-item>
            <el-button :icon="Search" type="primary" @click="getPage(1)">查询</el-button>
            <el-button :icon="Plus" type="primary" @click="empAddRef.open(depList)">新增</el-button>
            <el-button :icon="Delete" type="danger"@click="execMultDel" >删除</el-button>
            <el-button @click="getPage(1)">重置</el-button>
        </el-form-item>

    </el-form>

    <el-table :data="page.list" @selection-change="onSelectionChange" style="width: 100%; margin-top: 20px;">
        <el-table-column type="selection" width="55"></el-table-column>
        <el-table-column prop="e_id" label="员工工号" width="80"></el-table-column>
        <el-table-column prop="e_name" label="员工姓名"width="100"></el-table-column>
        <el-table-column prop="e_sex" label="员工性别"width="60">
            <template #default="{ row }">
                {{ row.e_sex === 1 ? '男' : '女' }}
                </template>
        </el-table-column>
        <el-table-column prop="e_birth" label="出生日期"width="150"></el-table-column>
        <el-table-column prop="d_name" label="部门名称"></el-table-column>
        
        <el-table-column label="员工状态">
            <template #default="{ row }">
                <el-tag :type="statusMap[row.e_status].type">{{row.e_status_name }}</el-tag>

            </template>
        </el-table-column>
        <el-table-column label="操作" width="200px">
            <template #default="{ row }">
                <el-button v-if="row.e_status === 0" size="small" @click="empUpdRef.open(depList,row)">修改</el-button>
                <el-button v-if="row.e_status === 0" type="danger" size="small" @click="execDel(row.e_id)">删除</el-button>
                <el-button v-if="row.e_status === 0" type="primary" size="small" @click="changeStatus(row.e_id,1)">确定</el-button>
                <el-button v-if="row.e_status === 1 || row.e_status === 3" type="success" size="small" @click="changeStatus(row.e_id,2)">启用</el-button>
                <el-button v-if="row.e_status === 2" type="danger" size="small"@click="changeStatus(row.e_id,3)">禁用</el-button>
            </template>
        </el-table-column>


    </el-table>
    <!-- 分页组件 -->
    <el-pagination :total="page.total" v-model:page-size="query.pageSize"v-model:current-page="query.pageNum" @current-change="getPage"@size-change="getPage(1)"
        layout="sizes, prev, pager, next, jumper,->,total" :page-sizes="[2,3,5, 10, 15, 20]" style="margin-top: 20px;">
    </el-pagination>

    <!-- 员工新增 -->
    <emp-add ref="empAddRef" :dep-list="depList" @add-ok="getPage(page.last+1)"></emp-add>
    
    <!-- 员工修改 -->
    <emp-upd ref="empUpdRef" :dep-list="depList" @upd-ok="getPage(page.current)"></emp-upd>
        
</template>
<script setup>


import { ref, reactive } from 'vue';
import req from '@/request'; // 引入异步访问服务端接口的封装对象
import { ElMessage } from 'element-plus'; // 引入Element Plus的消息提示组件
import { ElMessageBox } from 'element-plus';
import { Search, Plus, Delete } from '@element-plus/icons-vue';// 引入搜索图标



//定义状态映射
const statusMap = {
    0: { text: '未确定', type: 'info' },
    1: { text: '已确定', type: 'primary',statusOpr:'确定'},
    2: { text: '已启用', type: 'success' ,statusOpr:'启用'},
    3: { text: '已禁用', type: 'danger' ,statusOpr:'禁用'},

}; // 员工状态映射

const query = reactive({
    pageNum: 1, // 当前页码
    pageSize: 5, // 每页条数
    e_id: '', // 员工ID
    e_name: '', // 员工名称
    e_sex: '', // 员工性别
    e_birth_start: '', // 员工出生日期
    e_birth_end: '', // 员工出生日期
    e_status: '', // 员工状态
    d_id: '', // 员工部门ID
    
}); // 查询条件

//查询结果
const page = ref({
    total: 0, // 总条数
    list: [], // 数据列表
}); // 当前页码

const getPage = async (pageNum = 1) => {
    query.pageNum = pageNum; // 更新当前页码
    const res = await req.get('/info/emp', { params: query }); // 调用服务端接口获取数据
    page.value = res.data; // 更新查询结果
    //使用获取的分页数据相关值query.pageNum = res.data.pageNum; // 更新当前页码
    //query.pageSize = res.data.pageSize; // 更新每页条数
    //page.value.total = res.data.total; // 更新总条数
    //page.value.list = res.data.list; // 更新数据列表
    query.pageNum = page.value.current; // 更新当前页码
    query.pageSize = page.value.pageSize; // 更新每页条数


};
getPage(1); // 初始加载数据

const depList = ref([]); // 用于存储员工列表
const getDepList = async () => {
    const res = await req.get('/info/emp/dep'); // 调用服务端接口获取员工列表
    depList.value = res.data; // 更新员工列表
};
getDepList(); // 初始加载员工列表

const ids = ref([]); // 用于存储选中行的ID

// 处理选中行数据的函数
const onSelectionChange =selections=>{
    console.log('选中的行数据:', selections); // 处理选中的行数据
    ids.value = selections.map(item =>item.e_id     );// 将选中行的ID存储到ids数组中

};

//新增员工组件
import EmpAdd from './EmpAdd.vue';// 引入新增员工组件
const empAddRef = ref(null); // 用于获取新增员工组件实例

//修改员工组件
import EmpUpd from './EmpUpd.vue';// 引入新增员工组件
const empUpdRef = ref(null); // 用于获取新增员工组件实例

// 执行单删除操作
const execDel = async (e_id) => {
    await ElMessageBox.confirm('是否确认删除该员工?', '警告', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
    }); 
    await req.delete('/info/emp/'+e_id); // 调用服务端接口删除员工
    getPage(page.value.current); // 刷新当前页数据
    ElMessage.success('删除员工成功'); // 显示成功消息
}
// 执行批量删除操作
const execMultDel = async () => {
    if (!ids.value || !ids.value.length) { // 检查是否有选中行
        ElMessage.error('请至少选择一条数据'); // 提示用户至少选择一条数据
        return;
    }
    await ElMessageBox.confirm('是否确认删除选中的员工?', '警告', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
    });
    await req.delete('/info/emp', { data: ids.value }); // 调用服务端接口批量删除员工
    getPage(page.value.current); // 刷新当前页数据
    ElMessage.success('批量删除员工成功'); // 显示成功消息

}
//修改员工状态
const changeStatus = async (e_id, status) => {
    await ElMessageBox.confirm("你确认要"+statusMap[status].statusOpr+"选中的员工的状态吗?", "警告", {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
    });
    await req.put('/info/emp/'+e_id+'/'+status); // 调用服务端接口修改员工状态
    getPage(page.value.current); // 刷新当前页数据
    ElMessage.success(statusMap[status].statusOpr+"选中的员工的状态成功"); // 显示成功消息
};


</script>