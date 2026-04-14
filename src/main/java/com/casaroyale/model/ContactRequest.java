package com.casaroyale.model;
public class ContactRequest {
    private String name,mobile,email,roomType,visitDate,message;
    public String getName(){return name;} public void setName(String n){this.name=n;}
    public String getMobile(){return mobile;} public void setMobile(String m){this.mobile=m;}
    public String getEmail(){return email;} public void setEmail(String e){this.email=e;}
    public String getRoomType(){return roomType;} public void setRoomType(String r){this.roomType=r;}
    public String getVisitDate(){return visitDate;} public void setVisitDate(String v){this.visitDate=v;}
    public String getMessage(){return message;} public void setMessage(String msg){this.message=msg;}
}
