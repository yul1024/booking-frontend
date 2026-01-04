<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import axios from 'axios'
import { ref, reactive } from 'vue';

const deleteRow = (index: number) => {
  student_list.value.splice(index, 1)
}

const dialogFormVisible = ref(false)

const onAddItem = () => {
    dialogFormVisible.value = true
    // admin_list.value.push(admin)
}

const submit_admin = () => {
  console.log(student)
  student_list.value.push(student.value)
  dialogFormVisible.value = false
}


const student = ref({
  sstunum: "",
  sname: "",
  spassword: "",
  ssex: "",
  smadress: "",
  sbreaknum: "",
})


const student_list = ref(
  [
    {
        "sbreaknum": "0",
        "ssex": "M",
        "sname": "root",
        "sstunum": "123",
        "spassword": "123456",
        "smadress": null,
    },
    {
        "sbreaknum": null,
        "ssex": "M",
        "sname": "root",
        "sstunum": "1234",
        "spassword": "123456",
        "smadress": null,
    },
    {
        "sbreaknum": "0",
        "ssex": "M",
        "sname": "chenze",
        "sstunum": "518021910123",
        "spassword": "123456",
        "smadress": "23210240127@qq.com",
    },
    {
        "sbreaknum": "0",
        "ssex": "M",
        "sname": "chenze",
        "sstunum": "518021910124",
        "spassword": "123456",
        "smadress": "23210240127@qq.com",
    }
]
)
</script>

<template>
  <el-table :data="student_list" style="width: 100%">
    <el-table-column fixed prop="sstunum" label="sstunum" width="150" />
    <el-table-column prop="sname" label="sname" width="120" />
    <el-table-column prop="spassword" label="spassword" width="120" />
    <el-table-column prop="ssex" label="ssex" width="120" />
    <el-table-column prop="smadress" label="smaddress" width="500" />
    <el-table-column prop="sbreaknum" label="sbreaknum" width="120" />
    <el-table-column fixed="right" label="操作" width="120">
      <template #default="scope">
        <el-button
          link
          type="primary"
          size="small"
          @click.prevent="deleteRow(scope.$index)"
        >
          删除学生
        </el-button>
      </template>
    </el-table-column>
  </el-table>
  <el-button class="mt-4" style="width: 100%" @click="onAddItem">
    添加学生
  </el-button>

  <el-dialog v-model="dialogFormVisible" title="添加学生信息" width="500">
    <el-form :model="student">
      <el-form-item label="sstunum" label-width="140px">
        <el-input v-model="student.sstunum" autocomplete="off" />
      </el-form-item>
      <el-form-item label="sname" label-width="140px">
        <el-input v-model="student.sname" autocomplete="off" />
      </el-form-item>
      <el-form-item label="spassword" label-width="140px">
        <el-input v-model="student.spassword" autocomplete="off" />
      </el-form-item>
      <el-form-item label="ssex" label-width="140px">
        <el-input v-model="student.ssex" autocomplete="off" />
      </el-form-item>
      <el-form-item label="smaddress" label-width="140px">
        <el-input v-model="student.smadress" autocomplete="off" />
      </el-form-item>
      <el-form-item label="sbreaknum" label-width="140px">
        <el-input v-model="student.sbreaknum" autocomplete="off" />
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