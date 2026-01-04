<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import axios from 'axios'
import { ref, reactive } from 'vue';

const deleteRow = (index: number) => {
  admin_list.value.splice(index, 1)
}

const dialogFormVisible = ref(false)

const onAddItem = () => {
    dialogFormVisible.value = true
    // admin_list.value.push(admin)
}

const submit_admin = () => {
  console.log(admin)
  admin_list.value.push(admin.value)
  dialogFormVisible.value = false
}


const admin = ref({
    aid: '',
    aname: '',
    apassword: '',
    assex: '',
    amaddress: ''
})


const admin_list = ref(
  [
    {
        "aname": "admin3",
        "assex": "M",
        "apassword": "1234",
        "aid": "1234",
        "amaddress": "1234@qq.com"
    },
    {
        "aname": "admin2",
        "assex": "F",
        "apassword": "123456",
        "aid": "12345",
        "amaddress": "12345@qq.com"
    },
    {
        "aname": "admin",
        "assex": "M",
        "apassword": "123456",
        "aid": "123456",
        "amaddress": "123456@qq.com"
    },
    {
        "aname": null,
        "assex": null,
        "apassword": null,
        "aid": "123457",
        "amaddress": null
    }
]
)
</script>

<template>
  <el-table :data="admin_list" style="width: 100%">
    <el-table-column fixed prop="aid" label="aid" width="150" />
    <el-table-column prop="aname" label="aname" width="120" />
    <el-table-column prop="apassword" label="apassword" width="120" />
    <el-table-column prop="assex" label="assex" width="120" />
    <el-table-column prop="amaddress" label="amaddress" width="600" />
    <el-table-column fixed="right" label="操作" width="120">
      <template #default="scope">
        <el-button
          link
          type="primary"
          size="small"
          @click.prevent="deleteRow(scope.$index)"
        >
          删除管理员
        </el-button>
      </template>
    </el-table-column>
  </el-table>
  <el-button class="mt-4" style="width: 100%" @click="onAddItem">
    添加管理员
  </el-button>

  <el-dialog v-model="dialogFormVisible" title="添加管理员信息" width="500">
    <el-form :model="admin">
      <el-form-item label="aid" label-width="140px">
        <el-input v-model="admin.aid" autocomplete="off" />
      </el-form-item>
      <el-form-item label="aname" label-width="140px">
        <el-input v-model="admin.aname" autocomplete="off" />
      </el-form-item>
      <el-form-item label="apassword" label-width="140px">
        <el-input v-model="admin.apassword" autocomplete="off" />
      </el-form-item>
      <el-form-item label="assex" label-width="140px">
        <el-input v-model="admin.assex" autocomplete="off" />
      </el-form-item>
      <el-form-item label="amaddress" label-width="140px">
        <el-input v-model="admin.amaddress" autocomplete="off" />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submit_admin">
          提交
        </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<style scoped>

</style>