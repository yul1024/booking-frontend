# API接口文档

失败统一返回  样例

```
{
    "timestamp": "2024-05-23T04:11:15.756+00:00",
    "status": 500,
    "error": "Internal Server Error",
    "trace": "exception",
    "message": "No message available",
    "path": "/Student/addObook"
}
```



## 管理员页面

### 管理员

#### 添加管理员

**URL:**  /Administrator/addAdminstrator

**Method:**  POST

**Request Body :**

**aid** 是 **int** 类型，值没有引号

```json
{
    "aid": 123,
    "aname": "root",
    "apassword": "123456",
    "assex": "M",
    "amaddress": "1234@qq.com "      
}
```

**成功时无返回值**





#### 删除管理员

**URL:**  /Administrator/deleteAdminstrator

**Method:**  POST

**Request Body :**

**aid** 是 **int** 类型，值没有引号

```json
{
    "aid": 123      
}
```

**成功返回 true**

#### 获取管理员数据列表

**URL:**  /Administrator/getAdminstrator

**Method:**  GET

**响应:**

**成功**

```JSON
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
```



### 学生



#### 添加学生

**URL:**  /Administrator/addStudent

**Method:**  POST

**Request Body :**

```json
{
    "sstunum": "123",
    "sname": "root",
    "spassword": "123456",
    "ssex": "M",
    "smaddress": "1234@qq.com",
    "sbreaknum": 0
}
```

**成功时无返回值**

#### 删除学生

**URL:**  /Administrator/deleteStudent

**Method:**  POST

**Request Body :**

```json
{
    "sstunum": "123"      
}
```

**成功返回 true**

#### 获取学生数据列表

**URL:**  /Administrator/getStudent

**Method:**  GET

**响应:**

**成功**

```JSON
[
    {
        "sbreaknum": "0",
        "ssex": "M",
        "sname": "root",
        "sstunum": "123",
        "spassword": "123456",
        "smadress": null
    },
    {
        "sbreaknum": null,
        "ssex": "M",
        "sname": "root",
        "sstunum": "1234",
        "spassword": "123456",
        "smadress": null
    },
    {
        "sbreaknum": "0",
        "ssex": "M",
        "sname": "chenze",
        "sstunum": "518021910123",
        "spassword": "123456",
        "smadress": "23210240127@qq.com"
    },
    {
        "sbreaknum": "0",
        "ssex": "M",
        "sname": "chenze",
        "sstunum": "518021910124",
        "spassword": "123456",
        "smadress": "23210240127@qq.com"
    }
]
```







### 自习室



#### 添加自习室

**URL:**  /Administrator/addRoom

**Method:**  POST

**Request Body :**

```json
{
    "rid": 123,
    "rclassnum": "105",
    "rcapacity": 60,
    "ropentime": "00:00:00",
    "rclosetime": "23:00:00",
    "ruse": "Free",
    "ruseseat": 0,
    "rserveseat": 50,
    "rbuildnum": "JA"
}
```

**成功时无返回**

#### 删除自习室

**URL:**  /Administrator/deleteRoom

**Method:**  POST

**Request Body :**

```json
{
    "rid": 123      
}
```

成功返回true

#### 获取自习室列表

**URL:**  /Administrator/getRoom

**Method:**  GET

**响应:**

**成功**

```JSON
[
    {
        "ruse": "Free",
        "rcapacity": "89",
        "rserveseat": "60",
        "rclosetime": "Thu Jan 01 17:00:00 CST 1970",
        "rbuildnum": "A",
        "ropentime": "Thu Jan 01 10:45:00 CST 1970",
        "ruseseat": "22",
        "rid": "11651",
        "rclassnum": "A302"
    },
    {
        "ruse": "Meeting",
        "rcapacity": "40",
        "rserveseat": "23",
        "rclosetime": "Thu Jan 01 23:59:00 CST 1970",
        "rbuildnum": "A",
        "ropentime": "Thu Jan 01 00:01:00 CST 1970",
        "ruseseat": "0",
        "rid": "12478",
        "rclassnum": "A407"
    }
]
```



#### 设定自习室用途

use:  Class,Free,Close,Meeting

**URL:**  /Administrator/setRoomuse

**Method:**  POST

**Request Body :**

```json
{
    "rid": 123,
    "ruse": "Meeting"
}
```

成功无返回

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

成功无返回

### 座位



#### 添加座位

**URL:**  /Administrator/addSeat

**Method:**  POST

**Request Body :**

Status 只能为'Free','Reserved','Using'  三者之一

```json
{
    "sid": 123,
    "sroomid": 1231,
    "status": "Reserved",
    "sinfo": "附近有电源插座",
    "slatitude": 350.456456,
    "slongtitude": 99.456444,
    "sqrcodedata" : "base64_encoded_blob_data_here"
}
```



#### 删除座位

**URL:**  /Administrator/deleteSeat

**Method:**  POST

**Request Body :**

```json
{
    "sid": 123      
}
```



#### 获取座位数据列表

**URL:**  /Administrator/getSeat

**Method:**  GET

**响应:**

**成功**

```JSON
[
    {
        "sqrcodedata": null,
        "slongtitude": "99.456444",
        "sinfo": "附近有电源插座",
        "slatitude": "350.456456",
        "sroomid": "1231",
        "sid": "123",
        "status": "Free"
    },
    {
        "sqrcodedata": null,
        "slongtitude": "99.456444",
        "sinfo": "附近有电源插座",
        "slatitude": "350.456456",
        "sroomid": "1231",
        "sid": "1234",
        "status": "Reserved"
    }
]
```



## 登陆页面

#### 登陆功能

**URL:**   /User/Login

**Method: POST**

**RequestBody**:

```
{
	"usertype" : "student",
	"userId" : "1234",
	"password" : "123456"
}
```

```
{
	"usertype" : "admin",
	"userId" : "1234",
	"password" : "1234"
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

**URL:**  /Student/addObook

**Method:**  POST

**Request Body :**

stuid是学生的学号

seatid是座位的id

roomid是自习室的id

```json
{
    "ostuid" :  "456456",
    "oseatid":  123477,
    "oroomid": 321,
    "ostarttime":"2024-04-01 07:50:00",
    "oendtime": "2024-04-01 09:50:00"
}
```

**Response**

```
{
    "oid": null,
    "ostuid": "456456",
    "oseatid": 1234,
    "oroomid": 321,
    "ostarttime": "2024-03-31T23:50:00.000+00:00",
    "oendtime": "2024-04-01T01:50:00.000+00:00",
    "ochecktime": null,
    "ochecked": null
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



**URL:**  /Student/checkObook

**Method:**  POST

**Request Body :**

```
{
	"obookid": "4",
	"checktime": "2024-04-01 07:50:00",
	"latitude": 50.456456,
	"longtitude": 99.45644
}
```

**Response**

是否签到属性

Ochecked: Y/N

```
{
    "oid": 3,
    "ostuid": "456456",
    "oseatid": 1234,
    "oroomid": 321,
    "ostarttime": "2024-03-31T23:50:00.000+00:00",
    "oendtime": "2024-04-01T01:50:00.000+00:00",
    "ochecktime": "2024-03-31T23:55:00.000+00:00",
    "ochecked": "Y"
}
```

### 搜索座位（搜索前要选好预约的时间段，返回这个时间段空闲的座位,搜索字段以空格分割）

**URL:** /Student/searchSeat

Method: GET

**Request Body:**

```
{
	"info": "电源",
	"starttime": "2024-04-01 07:50:00",
    "endtime": "2024-04-01 09:50:00"
}
```

**Response**：

```
[
    {
        "sqrcodedata": null,
        "slongtitude": "99.456444",
        "sinfo": "附近有电源插座",
        "slatitude": "350.456456",
        "sroomid": "1231",
        "sid": "123",
        "status": "Free"
    },
    {
        "sqrcodedata": null,
        "slongtitude": "99.456444",
        "sinfo": "附近有电源插座",
        "slatitude": "350.456456",
        "sroomid": "1231",
        "sid": "1235",
        "status": "Free"
    }
]
```



### 显示附近空闲的座位(搜索前要选好预约的时间段,同样要向Geolocation API 获取用户位置信息)

**URL:** /Student/searchNearSeat

Method: GET

**Request Body:**

```
{
	"latitude": 350.456456,
    "longtitude": 99.45644,
    "starttime": "2024-04-01 07:50:00",
    "endtime": "2024-04-01 09:50:00"
}
```

**Response**：

```
[
    {
        "sqrcodedata": null,
        "slongtitude": "99.456444",
        "sinfo": "附近有电源插座",
        "slatitude": "350.456456",
        "sroomid": "1231",
        "sid": "123",
        "status": "Free"
    },
    {
        "sqrcodedata": null,
        "slongtitude": "99.456444",
        "sinfo": "附近有电源插座",
        "slatitude": "350.456456",
        "sroomid": "1231",
        "sid": "1235",
        "status": "Free"
    }
]
```

### 个性化推荐座位（搜索前要选好预约的时间段，返回这个时间段空闲的座位）

**URL:** /Student/searchGoodSeat

Method: GET

**Request Body:**

```
{
	"stunum": "456456",
	"starttime": "2024-04-01 07:50:00",
    "endtime": "2024-04-01 09:50:00"
}
```

**Response**：

```
[
    {
        "sqrcodedata": null,
        "slongtitude": "99.456444",
        "sinfo": "附近有电源插座",
        "slatitude": "350.456456",
        "sroomid": "1231",
        "sid": "123",
        "status": "Free"
    },
    {
        "sqrcodedata": null,
        "slongtitude": "99.456444",
        "sinfo": "附近有电源插座",
        "slatitude": "350.456456",
        "sroomid": "1231",
        "sid": "1235",
        "status": "Free"
    }
]
```



## 学生用户个人中心页面

#### 展现历史订单列表

#### 查询学生的订单

**URL:**  /History/searchObook

**Method:**  GET

**Request Body :**

```json
{
	"stuid": "1234"
}
```

**Response**

```
[
    {
        "oseatid": "1234",
        "ostuid": "456456",
        "ochecked": null,
        "oroomid": "321",
        "oid": "1",
        "ostarttime": "Mon Apr 01 07:50:00 CST 2024",
        "oendtime": "Mon Apr 01 09:50:00 CST 2024",
        "ochecktime": null
    },
    {
        "oseatid": "1234",
        "ostuid": "456456",
        "ochecked": null,
        "oroomid": "321",
        "oid": "2",
        "ostarttime": "Mon Apr 01 07:50:00 CST 2024",
        "oendtime": "Mon Apr 01 09:50:00 CST 2024",
        "ochecktime": null
    },
    {
        "oseatid": "1234",
        "ostuid": "456456",
        "ochecked": "Y",
        "oroomid": "321",
        "oid": "3",
        "ostarttime": "Mon Apr 01 07:50:00 CST 2024",
        "oendtime": "Mon Apr 01 09:50:00 CST 2024",
        "ochecktime": "Mon Apr 01 07:55:00 CST 2024"
    }
]
```



#### 再次预定功能

URL: /History/anotherObook

Method: POST

**Request Body**:

```
{
    "ostuid" :  "456456",
    "oseatid":  123477,
    "oroomid": 321,
    "ostarttime":"2024-04-01 07:50:00",
    "oendtime": "2024-04-01 09:50:00"
}
```

**Response**

```json
{
    "oid": null,
    "ostuid": "456456",
    "oseatid": 1234,
    "oroomid": 321,
    "ostarttime": "2024-03-31T23:50:00.000+00:00",
    "oendtime": "2024-04-01T01:50:00.000+00:00",
    "ochecktime": null,
    "ochecked": null
}
```



## 扫描二维码签到

**URL:**  /Student/checkObook

```
{
	"obookid": "4",
	"checktime": "2024-04-01 07:50:00",
	"latitude": 350.456456,
	"longtitude": 99.45644
}
```

**Method:**  POST

**Response**

是否签到属性

Ochecked: Y/N

成功则返回

```
{
    "oid": 4,
    "ostuid": "456456",
    "oseatid": 1234,
    "oroomid": 321,
    "ostarttime": "2024-03-31T23:50:00.000+00:00",
    "oendtime": "2024-04-01T01:50:00.000+00:00",
    "ochecktime": "2024-03-31T23:50:00.000+00:00",
    "ochecked": "Y"
}
```




