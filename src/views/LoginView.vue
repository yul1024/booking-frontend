<template>
  <div style="justify-content: center; align-items: center;">
    <h1>选择你的身份进行登录</h1>
    <el-form :model="form" label-width="auto" style="max-width: 600px">
      <el-form-item label="用户名">
        <el-input v-model="form.username" />
      </el-form-item>
      <el-form-item label="用户类型">
        <el-select v-model="form.usertype" placeholder="请选择你的身份">
          <el-option label="管理员" value="administrator" />
          <el-option label="学生" value="student" />
        </el-select>
      </el-form-item>
      <el-form-item label="密码" prop="pass">
        <el-input v-model="form.password" type="password" autocomplete="off" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="onSubmit">登录</el-button>
        <el-button>取消</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>
  
  <script lang="ts" setup>
  import { reactive } from 'vue'
  
  // do not use same name with ref
  const form = reactive({
    username: '',
    usertype: '',
    password: '',
  })
  
  const onSubmit = () => {
    console.log('submit!')
  }
  </script>
  