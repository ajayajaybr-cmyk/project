#!/usr/bin/env node
/**
 * Healthcare Data Management Script
 * 
 * This script allows you to manage the healthcare_data.json file:
 * - View all data
 * - Backup data
 * - Restore from backup
 * - Export to CSV
 * - Reset to default sample data
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DB_FILE = path.join(__dirname, 'healthcare_data.json');
const BACKUP_DIR = path.join(__dirname, 'backups');

// Ensure backup directory exists
if (!fs.existsSync(BACKUP_DIR)) {
    fs.mkdirSync(BACKUP_DIR);
}

// Read database
function readDatabase() {
    try {
        if (fs.existsSync(DB_FILE)) {
            const data = fs.readFileSync(DB_FILE, 'utf8');
            return JSON.parse(data);
        }
    } catch (error) {
        console.error('❌ Error reading database:', error.message);
    }
    return null;
}

// Save database
function saveDatabase(data) {
    try {
        fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf8');
        console.log('✅ Database saved successfully');
        return true;
    } catch (error) {
        console.error('❌ Error saving database:', error.message);
        return false;
    }
}

// View data statistics
function viewStats() {
    const db = readDatabase();
    if (!db) {
        console.log('❌ No database found');
        return;
    }

    console.log('\n📊 Database Statistics:');
    console.log('━'.repeat(50));
    Object.keys(db).forEach(table => {
        console.log(`  ${table.padEnd(20)} : ${db[table].length} records`);
    });
    console.log('━'.repeat(50));
}

// Create backup
function createBackup() {
    const db = readDatabase();
    if (!db) {
        console.log('❌ No database to backup');
        return;
    }

    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const backupFile = path.join(BACKUP_DIR, `backup_${timestamp}.json`);

    try {
        fs.writeFileSync(backupFile, JSON.stringify(db, null, 2), 'utf8');
        console.log(`✅ Backup created: ${backupFile}`);
    } catch (error) {
        console.error('❌ Error creating backup:', error.message);
    }
}

// List backups
function listBackups() {
    if (!fs.existsSync(BACKUP_DIR)) {
        console.log('❌ No backups directory found');
        return [];
    }

    const files = fs.readdirSync(BACKUP_DIR)
        .filter(f => f.endsWith('.json'))
        .sort()
        .reverse();

    if (files.length === 0) {
        console.log('📁 No backups found');
        return [];
    }

    console.log('\n📁 Available Backups:');
    console.log('━'.repeat(50));
    files.forEach((file, index) => {
        const stats = fs.statSync(path.join(BACKUP_DIR, file));
        console.log(`  ${index + 1}. ${file} (${(stats.size / 1024).toFixed(2)} KB)`);
    });
    console.log('━'.repeat(50));

    return files;
}

// Restore from backup
function restoreBackup(backupFile) {
    const backupPath = path.join(BACKUP_DIR, backupFile);

    if (!fs.existsSync(backupPath)) {
        console.log('❌ Backup file not found');
        return;
    }

    try {
        const backupData = JSON.parse(fs.readFileSync(backupPath, 'utf8'));

        // Create a backup of current data before restoring
        createBackup();

        // Restore
        saveDatabase(backupData);
        console.log('✅ Database restored from backup');
    } catch (error) {
        console.error('❌ Error restoring backup:', error.message);
    }
}

// Export to CSV
function exportToCSV(tableName) {
    const db = readDatabase();
    if (!db || !db[tableName]) {
        console.log(`❌ Table "${tableName}" not found`);
        return;
    }

    const data = db[tableName];
    if (data.length === 0) {
        console.log(`❌ Table "${tableName}" is empty`);
        return;
    }

    const headers = Object.keys(data[0]);
    const csvRows = [headers.join(',')];

    data.forEach(row => {
        const values = headers.map(header => {
            const value = row[header];
            // Escape quotes and wrap in quotes if contains comma
            const escaped = String(value).replace(/"/g, '""');
            return escaped.includes(',') ? `"${escaped}"` : escaped;
        });
        csvRows.push(values.join(','));
    });

    const csvContent = csvRows.join('\n');
    const csvFile = path.join(__dirname, `${tableName}_export.csv`);

    try {
        fs.writeFileSync(csvFile, csvContent, 'utf8');
        console.log(`✅ Exported ${data.length} records to ${csvFile}`);
    } catch (error) {
        console.error('❌ Error exporting to CSV:', error.message);
    }
}

// View table data
function viewTable(tableName, limit = 10) {
    const db = readDatabase();
    if (!db || !db[tableName]) {
        console.log(`❌ Table "${tableName}" not found`);
        return;
    }

    const data = db[tableName];
    console.log(`\n📋 Table: ${tableName} (showing first ${limit} records)`);
    console.log('━'.repeat(80));
    console.log(JSON.stringify(data.slice(0, limit), null, 2));
    console.log('━'.repeat(80));
    console.log(`Total records: ${data.length}`);
}

// Main menu
function showMenu() {
    console.log('\n🏥 Healthcare Data Management Tool');
    console.log('━'.repeat(50));
    console.log('1. View database statistics');
    console.log('2. View table data');
    console.log('3. Create backup');
    console.log('4. List backups');
    console.log('5. Restore from backup');
    console.log('6. Export table to CSV');
    console.log('7. Exit');
    console.log('━'.repeat(50));
}

// Get command line arguments
const args = process.argv.slice(2);
const command = args[0];

switch (command) {
    case 'stats':
        viewStats();
        break;

    case 'view':
        if (args[1]) {
            const limit = args[2] ? parseInt(args[2]) : 10;
            viewTable(args[1], limit);
        } else {
            console.log('Usage: node manage_data.js view <table_name> [limit]');
            console.log('Available tables: patients, beds, doctors, iot_vitals, risk_predictions, users');
        }
        break;

    case 'backup':
        createBackup();
        break;

    case 'list-backups':
        listBackups();
        break;

    case 'restore':
        if (args[1]) {
            restoreBackup(args[1]);
        } else {
            const backups = listBackups();
            if (backups.length > 0) {
                console.log('\nUsage: node manage_data.js restore <backup_filename>');
            }
        }
        break;

    case 'export':
        if (args[1]) {
            exportToCSV(args[1]);
        } else {
            console.log('Usage: node manage_data.js export <table_name>');
            console.log('Available tables: patients, beds, doctors, iot_vitals, risk_predictions, users');
        }
        break;

    case 'help':
    default:
        console.log('\n🏥 Healthcare Data Management Tool');
        console.log('━'.repeat(50));
        console.log('\nUsage: node manage_data.js <command> [options]');
        console.log('\nCommands:');
        console.log('  stats                     - View database statistics');
        console.log('  view <table> [limit]      - View table data (default limit: 10)');
        console.log('  backup                    - Create a backup of current database');
        console.log('  list-backups              - List all available backups');
        console.log('  restore <backup_file>     - Restore from a backup');
        console.log('  export <table>            - Export table to CSV');
        console.log('  help                      - Show this help message');
        console.log('\nExamples:');
        console.log('  node manage_data.js stats');
        console.log('  node manage_data.js view patients 20');
        console.log('  node manage_data.js backup');
        console.log('  node manage_data.js export patients');
        console.log('━'.repeat(50));
        break;
}
