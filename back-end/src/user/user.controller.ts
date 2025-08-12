import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Res,
} from '@nestjs/common';
import { Response } from 'express'; 
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  
  @Post()
  async create(@Body() createUserDto: CreateUserDto) {
    try {
      const user = await this.userService.create(createUserDto);
      return { message: 'User created successfully', data: user };
    } catch (error) {
      return { message: 'Error creating user', error: error.message };
    }
  }
@Get('/test/:code')
  test(@Param('code') code: string, @Res() res: Response) {
    res.send(`Code: ${code}`);
  }


  @Get()
  async findAll() {
    try {
      const users = await this.userService.findAll();
      return { message: 'Users fetched successfully', data: users };
    } catch (error) {
      return { message: 'Error fetching users', error: error.message };
    }
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    try {
      const user = await this.userService.findOne(id);
      return { message: 'User fetched successfully', data: user };
    } catch (error) {
      return { message: 'Error fetching user', error: error.message };
    }
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updateUserDto: UpdateUserDto,
  ) {
    try {
      const updatedUser = await this.userService.update(id, updateUserDto);
      return { message: 'User updated successfully', data: updatedUser };
    } catch (error) {
      return { message: 'Error updating user', error: error.message };
    }
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    try {
      const result = await this.userService.remove(id);
      return { message: 'User deleted successfully', data: result };
    } catch (error) {
      return { message: 'Error deleting user', error: error.message };
    }
  }
  
}




