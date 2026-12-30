create database if not exists mern_web_db;
use mern_web_db;
create table if not exists department(
	dept_id int primary key auto_increment,
    location varchar (20) not null,
    dept_name varchar(15)unique not null);


    create table if not exists user(
		id int primary key auto_increment,
        first_name varchar(50) not null,
        last_name varchar(50) not null,
        email varchar(100) unique not null,
        phone varchar(15) unique,
        city varchar(50) NOT NULL,
        role enum('admin','staff') default 'staff',
        is_active boolean default true,
        dept_id int ,
        foreign key (dept_id) references depertments(dept_id),
        created_at timestamp default current_timestamp);
        
	INSERT INTO department VALUES
	(1, 'pune','IT'),
	(2, 'Mumbai','HR' ),
	(3, 'Nashik','Finance'),
	(4, 'Nagpur','Marketing'),
	(5, 'Kolhapur','Sales' );
    
    INSERT INTO user(first_name,last_name,email,phone,city,role,dept_id) VALUES
('Rahul', 'Patil', 'rahul@example.com', '9000000001', 'Pune', 'ADMIN', 1),
('Priya', 'Sharma', 'priya@example.com', '9000000002', 'Mumbai', 'STAFF', 2),
('Amit', 'Deshmukh', 'amit@example.com', '9000000003', 'Pune', 'STAFF', 1),
('Sneha', 'Joshi', 'sneha@example.com', '9000000004', 'Nashik', 'STAFF', 3),
('Rohan', 'Shinde', 'rohan@example.com', '9000000005', 'Mumbai', 'ADMIN', 2),
('Neha', 'Pawar', 'neha@example.com', '9000000006', 'Pune', 'STAFF', 1),
('Akash', 'Kadam', 'akash@example.com', '9000000007', 'Nagpur', 'STAFF', 4),
('Pooja', 'Jadhav', 'pooja@example.com', '9000000008', 'Kolhapur', 'STAFF', 5),
('Aditya', 'More', 'aditya@example.com', '9000000009', 'Pune', 'STAFF', 1),
('Sakshi', 'Kulkarni', 'sakshi@example.com', '9000000010', 'Mumbai', 'ADMIN', 2);

select * from user,department;
 
select first_name,last_name,email,phone from user;

select * from user where city='pune';

select * from user where 
role='staff' and is_active='true';

select * from user where city='Mumbai'or 'Nashik';

select first_name from user 
order by first_name;

select * from user 
order by id
limit 5;

select u.first_name ,u.last_name,d.dept_name
from user u
join department d
on u.dept_id=d.dept_id;

select u.first_name, u.last_name,d.dept_name
from user u
join department d
on u.dept_id=d.dept_id
where dept_name='IT';

select u.first_name,u.last_name,d.location
from user u
join department d
on u.dept_id=d.dept_id
where location='Mumbai';

select u.first_name,u.last_name,dept_name
from user u
join department d
on u.dept_id=d.dept_id
where role='admin';

select u.first_name,u.last_name,u.city,dept_name
from user u
join department d
on u.dept_id=d.dept_id
where u.city='pune';

select u.* , d.dept_name
from user u
join department d
on u.dept_id=d.dept_id
order by dept_name;