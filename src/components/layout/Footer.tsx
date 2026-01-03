"use client";

import { Typography } from "@material-tailwind/react";

export function Footer() {
  return (
    <footer className="bg-primary border-t border-white/10 text-gray-400">
      <div className="container mx-auto px-6 py-12 grid md:grid-cols-3 gap-8">
        
        <div>
          <Typography variant="h6" className="text-white mb-4">
            HPL Healthcare
          </Typography>
          <Typography className="text-sm">
            Trusted healthcare services with compassion and innovation.
          </Typography>
        </div>

        <div>
          <Typography variant="h6" className="text-white mb-4">
            Quick Links
          </Typography>
          <ul className="space-y-2 text-sm">
            <li>About Us</li>
            <li>Departments</li>
            <li>Doctors</li>
            <li>Contact</li>
          </ul>
        </div>

        <div>
          <Typography variant="h6" className="text-white mb-4">
            Contact
          </Typography>
          <Typography className="text-sm">
            Phone: +880 1234 567890 <br />
            Email: info@hplbd.com
          </Typography>
        </div>
      </div>

      <div className="border-t border-white/10 text-center py-4 text-sm">
        © {new Date().getFullYear()} HPL Healthcare
      </div>
    </footer>
  );
}
