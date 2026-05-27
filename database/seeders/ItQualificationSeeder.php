<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class ItQualificationSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('it_qualifications')->truncate();

        $qualifications = [
            // IPA 国家試験レベル1〜4
            ['id' => 1, 'category' => 'IPA 国家試験レベル1（ ITリテラシー）', 'sub_category' => 'ー', 'name' => 'ITパスポート試験 (IP)', 'display_order' => 1],
            ['id' => 2, 'category' => 'IPA 国家試験レベル2（ ITの基本）', 'sub_category' => 'ー', 'name' => '情報セキュリティマネジメント試験 (SG)', 'display_order' => 2],
            ['id' => 3, 'category' => 'IPA 国家試験レベル2（ ITの基本）', 'sub_category' => 'ー', 'name' => '基本情報技術者試験 (FE)', 'display_order' => 3],
            ['id' => 4, 'category' => 'IPA 国家試験レベル3（ ITの応用）', 'sub_category' => 'ー', 'name' => '応用情報技術者試験 (AP)', 'display_order' => 4],
            ['id' => 5, 'category' => 'IPA 国家試験レベル4（高度情報処理技術者試験）', 'sub_category' => 'ー', 'name' => 'ITストラテジスト試験 (ST)', 'display_order' => 5],
            ['id' => 6, 'category' => 'IPA 国家試験レベル4（高度情報処理技術者試験）', 'sub_category' => 'ー', 'name' => 'システムアーキテクト試験 (SA)', 'display_order' => 6],
            ['id' => 7, 'category' => 'IPA 国家試験レベル4（高度情報処理技術者試験）', 'sub_category' => 'ー', 'name' => 'ネットワークスペシャリスト試験 (NW)', 'display_order' => 7],
            ['id' => 8, 'category' => 'IPA 国家試験レベル4（高度情報処理技術者試験）', 'sub_category' => 'ー', 'name' => 'データベーススペシャリスト試験 (DB)', 'display_order' => 8],
            ['id' => 9, 'category' => 'IPA 国家試験レベル4（高度情報処理技術者試験）', 'sub_category' => 'ー', 'name' => 'エンベデッドシステムスペシャリスト試験 (ES)', 'display_order' => 9],
            ['id' => 10, 'category' => 'IPA 国家試験レベル4（高度情報処理技術者試験）', 'sub_category' => 'ー', 'name' => 'プロジェクトマネージャ試験 (PM)', 'display_order' => 10],
            ['id' => 11, 'category' => 'IPA 国家試験レベル4（高度情報処理技術者試験）', 'sub_category' => 'ー', 'name' => 'ITサービスマネージャ試験 (SM)', 'display_order' => 11],
            ['id' => 12, 'category' => 'IPA 国家試験レベル4（高度情報処理技術者試験）', 'sub_category' => 'ー', 'name' => 'システム監査技術者試験 (AU)', 'display_order' => 12],
            ['id' => 13, 'category' => 'IPA 国家試験レベル4（高度情報処理技術者試験）', 'sub_category' => 'ー', 'name' => '情報処理安全確保支援士試験 (SC)', 'display_order' => 13],

            // クラウド・インフラ・DevOps資格
            ['id' => 14, 'category' => 'クラウド・インフラ・DevOps資格', 'sub_category' => 'AWS', 'name' => 'AWS Certified Cloud Practitioner（初心者向け）', 'display_order' => 14],
            ['id' => 15, 'category' => 'クラウド・インフラ・DevOps資格', 'sub_category' => 'AWS', 'name' => 'AWS Certified Solutions Architect - Associate / Professional', 'display_order' => 15],
            ['id' => 16, 'category' => 'クラウド・インフラ・DevOps資格', 'sub_category' => 'AWS', 'name' => 'AWS Certified Developer - Associate', 'display_order' => 16],
            ['id' => 17, 'category' => 'クラウド・インフラ・DevOps資格', 'sub_category' => 'AWS', 'name' => 'AWS Certified SysOps Administrator - Associate', 'display_order' => 17],
            ['id' => 18, 'category' => 'クラウド・インフラ・DevOps資格', 'sub_category' => 'AWS', 'name' => 'AWS Certified DevOps Engineer - Professional', 'display_order' => 18],
            ['id' => 19, 'category' => 'クラウド・インフラ・DevOps資格', 'sub_category' => 'AWS', 'name' => 'AWS Certified Security - Specialty', 'display_order' => 19],
            ['id' => 20, 'category' => 'クラウド・インフラ・DevOps資格', 'sub_category' => 'Microsoft', 'name' => 'Microsoft Certified: Azure Fundamentals (AZ-900)', 'display_order' => 20],
            ['id' => 21, 'category' => 'クラウド・インフラ・DevOps資格', 'sub_category' => 'Microsoft', 'name' => 'Microsoft Certified: Azure Administrator Associate (AZ-104)', 'display_order' => 21],
            ['id' => 22, 'category' => 'クラウド・インフラ・DevOps資格', 'sub_category' => 'Microsoft', 'name' => 'Microsoft Certified: Azure Solutions Architect Expert (AZ-305)', 'display_order' => 22],
            ['id' => 23, 'category' => 'クラウド・インフラ・DevOps資格', 'sub_category' => 'Microsoft', 'name' => 'Microsoft Certified: Azure DevOps Engineer Expert (AZ-400)', 'display_order' => 23],
            ['id' => 24, 'category' => 'クラウド・インフラ・DevOps資格', 'sub_category' => 'Microsoft', 'name' => 'Microsoft Certified: Azure Security Engineer Associate (AZ-500)', 'display_order' => 24],
            ['id' => 25, 'category' => 'クラウド・インフラ・DevOps資格', 'sub_category' => 'Google', 'name' => 'Google Associate Cloud Engineer（入門向け）', 'display_order' => 25],
            ['id' => 26, 'category' => 'クラウド・インフラ・DevOps資格', 'sub_category' => 'Google', 'name' => 'Google Professional Cloud Architect', 'display_order' => 26],
            ['id' => 27, 'category' => 'クラウド・インフラ・DevOps資格', 'sub_category' => 'Google', 'name' => 'Google Professional Data Engineer', 'display_order' => 27],
            ['id' => 28, 'category' => 'クラウド・インフラ・DevOps資格', 'sub_category' => 'Google', 'name' => 'Google Professional Cloud Developer', 'display_order' => 28],
            ['id' => 29, 'category' => 'クラウド・インフラ・DevOps資格', 'sub_category' => 'Google', 'name' => 'Google Professional Cloud Security Engineer', 'display_order' => 29],
            ['id' => 30, 'category' => 'クラウド・インフラ・DevOps資格', 'sub_category' => 'CompTIA', 'name' => 'CompTIA Cloud Essentials+（クラウドの基礎）', 'display_order' => 30],
            ['id' => 31, 'category' => 'クラウド・インフラ・DevOps資格', 'sub_category' => 'CompTIA', 'name' => 'CompTIA Cloud+（中級者向け）', 'display_order' => 31],
            ['id' => 32, 'category' => 'クラウド・インフラ・DevOps資格', 'sub_category' => 'ー', 'name' => 'Certified Kubernetes Administrator (CKA)', 'display_order' => 32],
            ['id' => 33, 'category' => 'クラウド・インフラ・DevOps資格', 'sub_category' => 'ー', 'name' => 'HashiCorp Certified: Terraform Associate', 'display_order' => 33],

            // 開発・プログラミング
            ['id' => 34, 'category' => '開発・プログラミング', 'sub_category' => 'AWS', 'name' => 'AWS Certified Developer - Associate', 'display_order' => 34],
            ['id' => 35, 'category' => '開発・プログラミング', 'sub_category' => 'CompTIA', 'name' => 'CompTIA IT Fundamentals+ (ITF+)', 'display_order' => 35],
            ['id' => 36, 'category' => '開発・プログラミング', 'sub_category' => 'Microsoft', 'name' => 'Azure Developer Associate (AZ-204)', 'display_order' => 36],
            ['id' => 37, 'category' => '開発・プログラミング', 'sub_category' => 'Microsoft', 'name' => 'Microsoft Certified: DevOps Engineer Expert (AZ-400)', 'display_order' => 37],
            ['id' => 38, 'category' => '開発・プログラミング', 'sub_category' => 'Oracle', 'name' => 'Oracle Java Certification（OCAJP）', 'display_order' => 38],
            ['id' => 39, 'category' => '開発・プログラミング', 'sub_category' => 'Oracle', 'name' => 'Oracle Java Certification（OCPJP）', 'display_order' => 39],
            ['id' => 40, 'category' => '開発・プログラミング', 'sub_category' => 'Oracle', 'name' => 'Oracle Java SE 11 Developer (1Z0-819)', 'display_order' => 40],
            ['id' => 41, 'category' => '開発・プログラミング', 'sub_category' => 'Python', 'name' => 'Python Institute: PCEP', 'display_order' => 41],
            ['id' => 42, 'category' => '開発・プログラミング', 'sub_category' => 'Python', 'name' => 'Python Institute: PCAP', 'display_order' => 42],
            ['id' => 43, 'category' => '開発・プログラミング', 'sub_category' => 'ー', 'name' => 'PMI Agile Certified Practitioner (PMI-ACP)', 'display_order' => 43],
            ['id' => 44, 'category' => '開発・プログラミング', 'sub_category' => 'ー', 'name' => 'C Programming Language Certified Associate（CLA）', 'display_order' => 44],
            ['id' => 45, 'category' => '開発・プログラミング', 'sub_category' => 'ー', 'name' => 'Zend Certified PHP Engineer', 'display_order' => 45],
            ['id' => 46, 'category' => '開発・プログラミング', 'sub_category' => 'ー', 'name' => 'Certified Kubernetes Application Developer (CKAD)', 'display_order' => 46],
            ['id' => 47, 'category' => '開発・プログラミング', 'sub_category' => 'ー', 'name' => 'ISTQB Certified Tester', 'display_order' => 47],

            // セキュリティ資格
            ['id' => 48, 'category' => 'セキュリティ資格', 'sub_category' => 'ー', 'name' => '情報処理安全確保支援士（登録セキスペ）', 'display_order' => 48],
            ['id' => 49, 'category' => 'セキュリティ資格', 'sub_category' => 'ー', 'name' => '情報セキュリティマネジメント試験（SG）', 'display_order' => 49],
            ['id' => 50, 'category' => 'セキュリティ資格', 'sub_category' => 'CompTIA', 'name' => 'CompTIA Security+（日本語対応）', 'display_order' => 50],
            ['id' => 51, 'category' => 'セキュリティ資格', 'sub_category' => 'Certified', 'name' => 'CISSP (Certified Information Systems Security Professional)', 'display_order' => 51],
            ['id' => 52, 'category' => 'セキュリティ資格', 'sub_category' => 'Certified', 'name' => 'CEH (Certified Ethical Hacker)', 'display_order' => 52],
            ['id' => 53, 'category' => 'セキュリティ資格', 'sub_category' => 'Certified', 'name' => 'CISA (Certified Information Systems Auditor)', 'display_order' => 53],
            ['id' => 54, 'category' => 'セキュリティ資格', 'sub_category' => 'Certified', 'name' => 'CISM (Certified Information Security Manager)', 'display_order' => 54],
            ['id' => 55, 'category' => 'セキュリティ資格', 'sub_category' => 'Certified', 'name' => 'OSCP (Offensive Security Certified Professional)', 'display_order' => 55],

            // サーバー系資格
            ['id' => 56, 'category' => 'サーバー系資格', 'sub_category' => 'Linux', 'name' => 'LPIC（Linux Professional Institute Certification）', 'display_order' => 56],
            ['id' => 57, 'category' => 'サーバー系資格', 'sub_category' => 'Microsoft', 'name' => 'Windows Server Hybrid Administrator Associate', 'display_order' => 57],
            ['id' => 58, 'category' => 'サーバー系資格', 'sub_category' => 'Red Hat', 'name' => 'Red Hat Certified Engineer (RHCE)', 'display_order' => 58],
            ['id' => 59, 'category' => 'サーバー系資格', 'sub_category' => 'Red Hat', 'name' => 'Red Hat Certified System Administrator (RHCSA)', 'display_order' => 59],
            ['id' => 60, 'category' => 'サーバー系資格', 'sub_category' => 'Vmware', 'name' => 'VMware Certified Professional (VCP)', 'display_order' => 60],
            ['id' => 61, 'category' => 'サーバー系資格', 'sub_category' => 'Oracle', 'name' => 'Oracle Certified Professional, MySQL Database Administrator', 'display_order' => 61],

            // ネットワーク系資格
            ['id' => 62, 'category' => 'ネットワーク系資格', 'sub_category' => 'Cisco', 'name' => 'Cisco Certified Network Associate (CCNA)', 'display_order' => 62],
            ['id' => 63, 'category' => 'ネットワーク系資格', 'sub_category' => 'Cisco', 'name' => 'Cisco Certified Network Professional (CCNP)', 'display_order' => 63],
            ['id' => 64, 'category' => 'ネットワーク系資格', 'sub_category' => 'CompTIA', 'name' => 'CompTIA Network+', 'display_order' => 64],
            ['id' => 65, 'category' => 'ネットワーク系資格', 'sub_category' => 'ー', 'name' => 'Juniper Networks Certified Internet Associate (JNCIA)', 'display_order' => 65],
            ['id' => 66, 'category' => 'ネットワーク系資格', 'sub_category' => 'ー', 'name' => 'Wireshark Certified Network Analyst (WCNA)', 'display_order' => 66],
            ['id' => 67, 'category' => 'ネットワーク系資格', 'sub_category' => 'ー', 'name' => 'Certified Wireless Network Professional (CWNP)', 'display_order' => 67],
            ['id' => 68, 'category' => 'ネットワーク系資格', 'sub_category' => 'ー', 'name' => 'Palo Alto Networks Certified Network Security Engineer (PCNSE)', 'display_order' => 68],
            ['id' => 69, 'category' => 'ネットワーク系資格', 'sub_category' => 'ー', 'name' => 'F5 Certified BIG-IP Administrator', 'display_order' => 69],

            // ラスト項目
            ['id' => 70, 'category' => 'IPA 国家試験レベル1（ ITリテラシー）', 'sub_category' => 'ー', 'name' => 'ITパスポート試験 (IP)', 'display_order' => 70],
        ];

        DB::table('it_qualifications')->insert($qualifications);
    }
}