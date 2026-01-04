<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import axios from 'axios'
import { ref, reactive } from 'vue';

const deleteRow = (index: number) => {
  seat_list.value.splice(index, 1)
}

const dialogFormVisible = ref(false)

const onAddItem = () => {
    dialogFormVisible.value = true
    // admin_list.value.push(admin)
}

const submit_seat = () => {
  console.log(seat)
  seat_list.value.push(seat.value)
  dialogFormVisible.value = false
}


const seat = ref({
    "sid": "123",
    "sroomid": "1231",
    "status": "Reserved",
    "sinfo": "附近有电源插座",
    "slatitude": "350.456456",
    "slongtitude": "99.456444",
    "sqrcodedata" : "base64_encoded_blob_data_here"
})


const seat_list = ref(
    [
        {
            "sqrcodedata": "null",
            "slongtitude": "99.456444",
            "sinfo": "附近有电源插座",
            "slatitude": "350.456456",
            "sroomid": "1231",
            "sid": "123",
            "status": "Free"
        },
        {
            "sqrcodedata": "null",
            "slongtitude": "99.456444",
            "sinfo": "附近有电源插座",
            "slatitude": "350.456456",
            "sroomid": "1231",
            "sid": "1234",
            "status": "Reserved"
        }
    ]
)
</script>

<template>
  <el-table :data="seat_list" style="width: 100%">
    <el-table-column fixed prop="sid" label="sid" width="150" />
    <el-table-column prop="sroomid" label="sroomid" width="120" />
    <el-table-column prop="status" label="status" width="120" />
    <el-table-column prop="sinfo" label="sinfo" width="120" />
    <el-table-column prop="slatitude" label="slatitude" width="120" />
    <el-table-column prop="slongtitude" label="slongtitude" width="120" />
    <el-table-column prop="sqrcodedata" label="sqrcodedata" width="400" />
    <el-table-column fixed="right" label="操作" width="120">
      <template #default="scope">
        <el-button
          link
          type="primary"
          size="small"
          @click.prevent="deleteRow(scope.$index)"
        >
          删除座位
        </el-button>
      </template>
    </el-table-column>
  </el-table>
  <el-button class="mt-4" style="width: 100%" @click="onAddItem">
    添加座位
  </el-button>

  <el-dialog v-model="dialogFormVisible" title="添加座位信息" width="500">
    <el-form :model="seat">
      <el-form-item label="sid" label-width="140px">
        <el-input v-model="seat.sid" autocomplete="off" />
      </el-form-item>
      <el-form-item label="sroomid" label-width="140px">
        <el-input v-model="seat.sroomid" autocomplete="off" />
      </el-form-item>
      <el-form-item label="status" label-width="140px">
        <el-input v-model="seat.status" autocomplete="off" />
      </el-form-item>
      <el-form-item label="sinfo" label-width="140px">
        <el-input v-model="seat.sinfo" autocomplete="off" />
      </el-form-item>
      <el-form-item label="slatitude" label-width="140px">
        <el-input v-model="seat.slatitude" autocomplete="off" />
      </el-form-item>
      <el-form-item label="slongtitude" label-width="140px">
        <el-input v-model="seat.slongtitude" autocomplete="off" />
      </el-form-item>
      <el-form-item label="sqrcodedata" label-width="140px">
        <el-input v-model="seat.sqrcodedata" autocomplete="off" />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submit_seat">
          提交
        </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<style scoped>

</style>