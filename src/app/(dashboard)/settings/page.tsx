"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Settings, Save } from "lucide-react";

export default function SettingsPage() {
  return (
    <div>
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <Settings className="size-6 text-blue-400" />
          Settings
        </h1>
        <p className="text-white/60 mt-1">Manage your profile and preferences</p>
      </motion.div>

      <div className="max-w-2xl space-y-6">
        <Card className="border-white/10 bg-white/5 p-6">
          <h2 className="font-semibold text-white mb-4">Profile</h2>
          <div className="flex items-center gap-4 mb-6">
            <Avatar className="size-16">
              <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-lg">
                MM
              </AvatarFallback>
            </Avatar>
            <Button variant="outline" className="border-white/10 text-white/60">Change Avatar</Button>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-white/80">Name</Label>
              <Input defaultValue="User Name" className="bg-white/5 border-white/10 text-white" />
            </div>
            <div className="space-y-2">
              <Label className="text-white/80">Email</Label>
              <Input defaultValue="user@example.com" disabled className="bg-white/5 border-white/10 text-white/40" />
            </div>
            <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white">
              <Save className="size-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </Card>

        <Card className="border-white/10 bg-white/5 p-6">
          <h2 className="font-semibold text-white mb-4">Password</h2>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-white/80">Current Password</Label>
              <Input type="password" className="bg-white/5 border-white/10 text-white" />
            </div>
            <div className="space-y-2">
              <Label className="text-white/80">New Password</Label>
              <Input type="password" className="bg-white/5 border-white/10 text-white" />
            </div>
            <Button variant="outline" className="border-white/10 text-white/60">Change Password</Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
