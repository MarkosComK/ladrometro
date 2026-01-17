"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { Dropdown } from "../ui/dropdown/Dropdown";
import { DropdownItem } from "../ui/dropdown/DropdownItem";

export default function UserDropdown() {
	return (
	<div className="relative">
		<button
			className="flex items-center text-gray-700 dark:text-gray-400 dropdown-toggle"
		>
			<span className="mr-3 overflow-hidden rounded-full h-11 w-11">
				<Image
					width={44}
					height={44}
					src="/images/user/owner.jpg"
					alt="User"
				/>
			</span>
			<span className="block mr-1 font-medium text-theme-sm">Musharof</span>
		</button>
	</div>
	);
}
