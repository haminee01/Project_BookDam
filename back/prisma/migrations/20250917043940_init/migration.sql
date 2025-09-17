/*
  Warnings:

  - You are about to drop the `about_contents` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `faq_items` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `team_chat_messages` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `team_chat_messages` DROP FOREIGN KEY `team_chat_messages_team_id_fkey`;

-- DropForeignKey
ALTER TABLE `team_chat_messages` DROP FOREIGN KEY `team_chat_messages_user_id_fkey`;

-- DropTable
DROP TABLE `about_contents`;

-- DropTable
DROP TABLE `faq_items`;

-- DropTable
DROP TABLE `team_chat_messages`;
