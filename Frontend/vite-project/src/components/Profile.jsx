import React from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Profile = () => {
  return (
    <div className="pt-20 min-h-screen bg-gray-100 p-6 md:p-10">
      <div className="max-w-2xl mx-auto ">
        <Tabs defaultValue="profile" className="w-full">
          {/* Top Navigation Tabs - exactly as in both screenshots */}
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="profile" className="text-base py-3">
              Profile
            </TabsTrigger>
            <TabsTrigger value="orders" className="text-base py-3">
              Orders
            </TabsTrigger>
          </TabsList>

          {/* ===================== PROFILE TAB (matches both screenshots) ===================== */}
          <TabsContent value="profile">
            <div className="flex gap-10">
              {/* Left Side - Profile Picture + Change Picture (common in both screenshots) */}
              <div className="flex-shrink-0 flex flex-col items-center pt-4">
                <div className="w-52 h-52 rounded-full border-4 border-[#c026d3] shadow-md overflow-hidden">
                  <img
                    src="https://i.pravatar.cc/300?u=bappy"
                    alt="Profile Picture"
                    className="w-full h-full object-cover"
                  />
                </div>
                <Button className="mt-6 px-7 py-2.5 bg-pink-600 hover:bg-pink-700 text-white font-medium rounded-3xl text-sm shadow-sm">
                  Change Picture
                </Button>
              </div>

              {/* Right Side - Content Area (changes between Update Profile & Password) */}
              <div className="flex-1 space-y-8">
                {/* Update Profile Card - Exact match to first screenshot */}
                <Card className="shadow-sm border border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-3xl font-semibold">
                      Update Profile
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6 pt-2">
                    {/* First Name + Last Name - side by side */}
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label
                          htmlFor="firstName"
                          className="text-sm font-medium"
                        >
                          First Name
                        </Label>
                        <Input
                          id="firstName"
                          type="text"
                          placeholder="John"
                          defaultValue="John"
                          className="h-12"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label
                          htmlFor="lastName"
                          className="text-sm font-medium"
                        >
                          Last Name
                        </Label>
                        <Input
                          id="lastName"
                          type="text"
                          placeholder="Doe"
                          defaultValue="Doe"
                          className="h-12"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium">
                        Email
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="you@example.com"
                        defaultValue="john@example.com"
                        className="h-12"
                      />
                    </div>

                    {/* Phone Number */}
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-sm font-medium">
                        Phone Number
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="Enter your Contact No"
                        className="h-12"
                      />
                    </div>

                    {/* Address */}
                    <div className="space-y-2">
                      <Label htmlFor="address" className="text-sm font-medium">
                        Address
                      </Label>
                      <Input
                        id="address"
                        type="text"
                        placeholder="Enter your Address"
                        className="h-12"
                      />
                    </div>

                    {/* City */}
                    <div className="space-y-2">
                      <Label htmlFor="city" className="text-sm font-medium">
                        City
                      </Label>
                      <Input
                        id="city"
                        type="text"
                        placeholder="Enter your City"
                        className="h-12"
                      />
                    </div>

                    {/* Zip Code */}
                    <div className="space-y-2">
                      <Label htmlFor="zip" className="text-sm font-medium">
                        Zip Code
                      </Label>
                      <Input
                        id="zip"
                        type="text"
                        placeholder="Enter your ZipCode"
                        className="h-12"
                      />
                    </div>
                  </CardContent>

                  <CardFooter className="pt-6">
                    <Button
                      size="lg"
                      className="w-full bg-pink-600 hover:bg-pink-700 text-white h-12 text-base font-semibold rounded-2xl"
                    >
                      Update Profile
                    </Button>
                  </CardFooter>
                </Card>

                {/* Password Card - Exact match to second screenshot */}
                <Card className="shadow-sm border border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-2xl">Password</CardTitle>
                    <CardDescription className="text-gray-600">
                      Change your password here. After saving, you&apos;ll be
                      logged out.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Current Password */}
                    <div className="space-y-2">
                      <Label
                        htmlFor="currentPassword"
                        className="text-sm font-medium"
                      >
                        Current password
                      </Label>
                      <Input
                        id="currentPassword"
                        type="password"
                        placeholder="Current password"
                        className="h-12"
                      />
                    </div>

                    {/* New Password */}
                    <div className="space-y-2">
                      <Label
                        htmlFor="newPassword"
                        className="text-sm font-medium"
                      >
                        New password
                      </Label>
                      <Input
                        id="newPassword"
                        type="password"
                        placeholder="New password"
                        className="h-12"
                      />
                    </div>
                  </CardContent>

                  <CardFooter className="pt-6">
                    <Button
                      size="lg"
                      className="w-full bg-black hover:bg-gray-800 text-white h-12 text-base font-semibold rounded-2xl"
                    >
                      Save password
                    </Button>
                  </CardFooter>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* ===================== ORDERS TAB (placeholder - ready for your order data) ===================== */}
          <TabsContent value="orders">
            <Card className="shadow-sm border border-gray-200 max-w-2xl mx-auto">
              <CardHeader>
                <CardTitle className="text-2xl">Orders</CardTitle>
                <CardDescription className="text-gray-600">
                  Your order history and status will appear here.
                </CardDescription>
              </CardHeader>
              <CardContent className="py-12">
                <div className="text-center">
                  <p className="text-gray-400 text-lg">No orders yet</p>
                  <p className="text-sm text-gray-500 mt-2">
                    When you place an order, it will show up here.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Profile;
