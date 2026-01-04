# API接口文档

**后端给送给前端的响应数据格式均为**

```JSON
{
    "code" : 200(成功),500(失败),
    "message" : "re",
    "data" : {
        ...
    }
}
```



## 管理员页面

### 管理员

#### 添加管理员

**URL:**  /Administrator/addAdminstrator

**Method:**  POST

**Request Body :**

```json
{
    "id": 123,
    "name": "root",
    "password": "123456",
    "ssex": "M",
    "maddress": "1234@qq.com "      
}
```



#### 删除管理员

**URL:**  /Administrator/deleteAdminstrator

**Method:**  POST

**Request Body :**

```json
{
    "id": 123      
}
```



#### 获取管理员数据列表

**URL:**  /Administrator/getAdminstrator

**Method:**  GET

**响应:**

**成功**

```JSON
{
    "code" : 200
    "message" : "Success",
    "data" : [{
     "Aid": 123,
    "Aname": "root",
    "Apassword": "123456",
    "Assex": "M",
    "Amaddress": "1234@qq.com "     
},{
     "Aid": 123,
    "Aname": "root",
    "Apassword": "123456",
    "Assex": "M",
    "Amaddress": "1234@qq.com "   
}
    
    ]
}
```



### 学生



#### 添加学生

**URL:**  /Administrator/addStudent

**Method:**  POST

**Request Body :**

```json
{
    "stunum": "123",
    "name": "root",
    "password": "123456",
    "sex": "M",
    "maddress": "1234@qq.com",
    "breaknum": 0
}
```



#### 删除学生

**URL:**  /Administrator/deleteStudent

**Method:**  POST

**Request Body :**

```json
{
    "stunum": "123"      
}
```



#### 获取学生数据列表

**URL:**  /Administrator/getStudent

**Method:**  GET

**响应:**

**成功**

```JSON
{
    "code" : 200
    "message" : "Success",
    "data" : [{
    "Sstunum": "123",
    "Sname": "root",
    "Spassword": "123456",
    "Ssex": "M",
    "Smaddress": "1234@qq.com",
    "Sbreaknum": 0   
},{
    "Sstunum": "123",
    "Sname": "root",
    "Spassword": "123456",
    "Ssex": "M",
    "Smaddress": "1234@qq.com",
    "Sbreaknum": 0   
}
    ]
}
```







### 自习室



#### 添加自习室

**URL:**  /Administrator/addRoom

**Method:**  POST

**Request Body :**

```json
{
    "id": 123,
    "classnum": "105",
    "capacity": 60,
    "opentime": "00:00:00",
    "closetime": "23:00:00",
    "use": "Free",
    "useseat": 0,
    "reserveseat": 50,
    "buildnum": "JA"
}
```



#### 删除自习室

**URL:**  /Administrator/deleteRoom

**Method:**  POST

**Request Body :**

```json
{
    "id": 123      
}
```



#### 获取自习室列表

**URL:**  /Administrator/getRoom

**Method:**  GET

**响应:**

**成功**

```JSON
{
    "code" : 200
    "message" : "Success",
    "data" : [{
    "Rid": 123,
    "Rclassnum": "105",
    "Rcapacity": 60,
    "Ropentime": "00:00:00",
    "Rclosetime": "23:00:00",
    "Ruse": "Free",
    "Ruseseat": 0,
    "Rserveseat": 50,
    "Rbuildnum": "JA"  
},{
    "Rid": 123,
    "Rclassnum": "105",
    "Rcapacity": 60,
    "Ropentime": "00:00:00",
    "Rclosetime": "23:00:00",
    "Ruse": "Free",
    "Ruseseat": 0,
    "Rserveseat": 50,
    "Rbuildnum": "JA"  
}
    ]
}
```



#### 设定自习室用途

use:  Class,Free,Close,Meeting

**URL:**  /Administrator/setRoomuse

**Method:**  POST

**Request Body :**

```json
{
    "id": 123,
    "use": "Meeting"
}
```



#### 设置座位管理策略

收紧/正常/放宽  ：  1/2/3

**URL:**  /Administrator/setLevel

**Method:**  POST

**Request Body :**

```json
{
    "level": 1 
}
```



### 座位



#### 添加座位

**URL:**  /Administrator/addSeat

**Method:**  POST

**Request Body :**

```json
{
    "id": 123,
    "roomid": 1231,
    "status": 123456,
    "info": "附近有电源插座",
    "latitude": 350.456456,
    "longtitude": 99.456444，
    "qrcodedata" : "base64_encoded_blob_data_here"
}
```



#### 删除座位

**URL:**  /Administrator/deleteSeat

**Method:**  POST

**Request Body :**

```json
{
    "id": 123      
}
```



#### 获取座位数据列表

**URL:**  /Administrator/getSeat

**Method:**  GET

**响应:**

**成功**

```JSON
{
    "code" : 200
    "message" : "Success",
    "data": [{
    "Sid": 123,
    "Sroomid": 1231,
    "Status": 123456,
    "Sinfo": "附近有电源插座",
    "Slatitude": 50.456,
    "Slongtitude": 99.45644，
    "Sqrcodedata" : "base64_encoded_blob_data_here"  
},{
    "Sid": 123,
    "Sroomid": 1231,
    "Status": 123456,
    "Sinfo": "附近有电源插座",
    "Slatitude": 50.456,
    "Slongtitude": 99.45644，
    "Sqrcodedata" : "base64_encoded_blob_data_here"  
}
    ]
}
```



## 登陆页面

#### 登陆功能

**URL:**   /User/Login

**Method: POST**

**RequestBody**:

```
{
	"usertype" : student,
	"username" : test,
	"password" : 123456
}
```

**响应**

成功

```
{
	"message": "true",
	"token" : "12312365465",
	"userId": "123456",
	"userType": "student"
}
```

失败

```
{
	"message": "false",
	"token" : "",
	"userId": "-1",
	"userType": "student"
}
```



## 学生用户搜索页面

1. 搜索自习室 搜索座位
2. 签到功能
3. 根据用户订单历史推荐具有相同标签的座位
4. 显示自己附近最近的座位



### 订单



#### 预约座位

**URL:**  /Student/addOrder

**Method:**  POST

**Request Body :**

stuid是学生的学号

seatid是座位的id

roomid是自习室的id

```json
{
    "stuid" :  "456456",
    "seatid":  1234,
    "roomid": 321,
    "starttime"： "2024-04-01 07:50:00",
    "endtime"： "2024-04-01 09:50:00"
}
```

**Response**

```
{
    "code" : 200(成功),500(失败)
    "message" : "re",
    "data" : {
    "Oid" : 1234,
    "Ostuid" :  "456456",
    "Oseatid":  1234,
    "Oroomid": 321,
    "Ostarttime"： "2024-04-01 07:50:00",
    "Oendtime"： "2024-04-01 09:50:00",
    "Ochecked": N
    }
}
```





#### 签到功能(扫描二维码后进行签到)

**前端获取位置信息**：

- 在前端（Vue）中，你可以使用浏览器的 Geolocation API 来获取用户的地理位置。这个 API 允许你获取用户的经纬度坐标。
- 你可以在前端代码中调用以下 JavaScript 方法来获取位置信息：

```
navigator.geolocation.getCurrentPosition(
  (position) => {
    const latitude = position.coords.latitude;
    const longitude = position.coords.longitude;
    // 将经纬度信息传递给后端进行签到操作
  },
  (error) => {
    console.error('获取位置信息失败：', error.message);
  }
);
```



**URL:**  /Student/checkOrder

**Method:**  POST

**Request Body :**

```
{
	"orderid": "1234",
	"checktime": "2024-04-01 07:50:00",
	"latitude": 50.456456.
	"longtitude": 99.45644
}
```

**Response**

是否签到属性

Ochecked: Y/N

```
{
    "code" : 200,
    "message" : "success",
    "data" : {
    "Oid" : 1234,
    "Ostuid" :  "456456",
    "Oseatid":  1234,
    "Oroomid": 321,
    "Ostarttime"： "2024-04-01 07:50:00",
    "Oendtime"： "2024-04-01 09:50:00",
    "Ochecktime": "2024-04-01 07:50:00",
    "Ochecked": "Y"
    }
}
```

### 搜索座位（搜索前要选好预约的时间段，返回这个时间段空闲的座位,搜索字段以空格分割）

**URL:** /Student/searchSeat

Method: GET

**Request Body:**

```
{
	"info": "电源插座  靠近窗户 新图书馆 503"
	"starttime"： "2024-04-01 07:50:00",
    "endtime"： "2024-04-01 09:50:00"
}
```

**Response**：

```
{
    "code" : 200,
    "message" : "success",
    "data" : [{
    "Sid": 123,
    "Sroomid": 1231,
    "Status": 123456,
    "Sinfo": "附近有电源插座",
    "Slatitude": 50.456,
    "Slongtitude": 99.45644,
    "Sqrcodedata" : "base64_encoded_blob_data_here"  
},{
    "Sid": 123,
    "Sroomid": 1231,
    "Status": 123456,
    "Sinfo": "附近有电源插座",
    "Slatitude": 50.456,
    "Slongtitude": 99.45644，
    "Sqrcodedata" : "base64_encoded_blob_data_here"  
}
    ]
    
}
```



### 显示附近空闲的座位(搜索前要选好预约的时间段,同样要向Geolocation API 获取用户位置信息)

**URL:** /Student/searchNearSeat

Method: GET

**Request Body:**

```
{
	"latitude": 50.456,
    "longtitude": 99.45644,
    "starttime"： "2024-04-01 07:50:00",
    "endtime"： "2024-04-01 09:50:00"
}
```

**Response**：

```
{
    "code" : 200,
    "message" : "success",
    "data" : [{
    "Sid": 123,
    "Sroomid": 1231,
    "Status": 123456,
    "Sinfo": "附近有电源插座",
    "Slatitude": 50.456,
    "Slongtitude": 99.45644,
    "Sqrcodedata" : "base64_encoded_blob_data_here"  
},{
    "Sid": 123,
    "Sroomid": 1231,
    "Status": 123456,
    "Sinfo": "附近有电源插座",
    "Slatitude": 50.456,
    "Slongtitude": 99.45644，
    "Sqrcodedata" : "base64_encoded_blob_data_here"  
}
    ]    
}
```

### 个性化推荐座位（搜索前要选好预约的时间段，返回这个时间段空闲的座位）

**URL:** /Student/searchGoodSeat

Method: GET

**Request Body:**

```
{
	"stunum": 2321024045,
	"starttime"： "2024-04-01 07:50:00",
    "endtime"： "2024-04-01 09:50:00"
}
```

**Response**：

```
{
    "code" : 200,
    "message" : "success",
    "data" : [{
    "Sid": 123,
    "Sroomid": 1231,
    "Status": 123456,
    "Sinfo": "附近有电源插座",
    "Slatitude": 50.456,
    "Slongtitude": 99.45644,
    "Sqrcodedata" : "base64_encoded_blob_data_here"  
},{
    "Sid": 123,
    "Sroomid": 1231,
    "Status": 123456,
    "Sinfo": "附近有电源插座",
    "Slatitude": 50.456,
    "Slongtitude": 99.45644，
    "Sqrcodedata" : "base64_encoded_blob_data_here"  
}
    ]    
}
```



## 学生用户个人中心页面

#### 展现历史订单列表

#### 查询学生的订单

**URL:**  /History/searchOrder

**Method:**  GET

**Request Body :**

```json
{
	"stuid": "1234"
}
```

**Response**

```
{
    "code" : 200
    "message" : "Success",
    "data":[{
    "Oid" : 1234,
    "Ostuid" :  "456456",
    "Oseatid":  1234,
    "Oroomid": 321,
    "Ostarttime"： "2024-04-01 07:50:00",
    "Oendtime"： "2024-04-01 09:50:00",
    "Ochecked": "Y"
},{
    "Oid" : 1234,
    "Ostuid" :  "456456",
    "Oseatid":  1234,
    "Oroomid": 321,
    "Ostarttime"： "2024-04-01 07:50:00",
    "Oendtime"： "2024-04-01 09:50:00",
    "Ochecked": "Y"
}
    ]
}
```



#### 再次预定功能

URL: /History/anotherOrder

Method: POST

**Request Body**:

```
{
    "stuid" :  "456456",
    "seatid":  1234,
    "roomid": 321,
    "starttime"： "2024-04-01 07:50:00",
    "endtime"： "2024-04-01 09:50:00"
}
```

**Response**

```json
{
    "code" : 200(成功),500(失败)
    "message" : "re",
    "data" : {
    "Oid" : 1234,
    "Ostuid" :  "456456",
    "Oseatid":  1234,
    "Oroomid": 321,
    "Ostarttime"： "2024-04-01 07:50:00",
    "Oendtime"： "2024-04-01 09:50:00"
    }
}
```



## 扫描二维码签到页面



扫描二维码后进入的页面

如果是属于该用户的订单就有签到功能

#### 签到功能(扫描二维码后进行签到)

**前端获取位置信息**：

- 在前端（Vue）中，你可以使用浏览器的 Geolocation API 来获取用户的地理位置。这个 API 允许你获取用户的经纬度坐标。
- 你可以在前端代码中调用以下 JavaScript 方法来获取位置信息：

```
navigator.geolocation.getCurrentPosition(
  (position) => {
    const latitude = position.coords.latitude;
    const longitude = position.coords.longitude;
    // 将经纬度信息传递给后端进行签到操作
  },
  (error) => {
    console.error('获取位置信息失败：', error.message);
  }
);
```



**URL:**  /Student/checkOrder

**Method:**  POST

**Request Body :**

```
{
	"orderid": "1234",
	"checktime": "2024-04-01 07:50:00",
	"latitude": 50.456456.
	"longtitude": 99.45644
}
```

**Response**

是否签到属性

Ochecked: Y/N

```
{
    "code" : 200,
    "message" : "success",
    "data" : {
    "Oid" : 1234,
    "Ostuid" :  "456456",
    "Oseatid":  1234,
    "Oroomid": 321,
    "Ostarttime"： "2024-04-01 07:50:00",
    "Oendtime"： "2024-04-01 09:50:00",
    "Ochecktime": "2024-04-01 07:50:00",
    "Ochecked": "Y"
    }
}
```



如果是不属于该用户的订单，且如果该座位的状态是Free，有立即预约并签到的功能

如果是不属于该用户的订单，且该作为已被使用或者已被预定，那么就无法进行操作

例如

**URL**: https://localhost:32768/Student/Seatid/001