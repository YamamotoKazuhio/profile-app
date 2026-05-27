<!DOCTYPE html>
<html lang="ja">
<head>
    <meta charset="UTF-8">
    <title>プロフィールシート</title>
    <style>
        * {
            font-family: 'ipagothic', sans-serif !important;
        }

        body {
            font-family: 'ipagothic', sans-serif !important;
            color: #333333;
            line-height: 1.4;
            background-color: #ffffff;
            margin: 0;
            padding: 5px;
        }

        .header {
            text-align: center;
            border-bottom: 2px solid #333333;
            padding-bottom: 6px;
            margin-bottom: 12px;
        }

        .header h1 {
            font-size: 18px;
            margin: 0;
            letter-spacing: 2px;
        }

        .section-title {
            font-size: 13px;
            background-color: #f2f2f2;
            border-left: 5px solid #0056b3;
            padding: 4px 10px;
            margin-top: 14px;
            margin-bottom: 6px;
            font-weight: bold;
        }

        /* 💡 職務経歴用の特別なタイトル：必ず新しいページの先頭に配置する */
        .page-break-before-title {
            font-size: 13px;
            background-color: #f2f2f2;
            border-left: 5px solid #0056b3;
            padding: 4px 10px;
            margin-top: 14px;
            margin-bottom: 6px;
            font-weight: bold;
            page-break-before: always; /* 💡 これにより、職務経歴は必ず新しいページから始まります */
        }

        .keep-together {
            page-break-inside: avoid;
            margin-bottom: 12px;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 12px;
        }

        table, th, td {
            border: 1px solid #cccccc;
        }

        th {
            background-color: #f9f9f9;
            width: 25%;
            padding: 6px 10px;
            text-align: left;
            font-size: 11px;
        }

        td {
            padding: 6px 10px;
            font-size: 11px;
        }

        .skill-item {
            display: inline-block;
            margin-right: 10px;
            font-size: 11px;
        }

        .career-meta {
            font-size: 11px;
            color: #555555;
            margin-bottom: 4px;
        }

        .career-block {
            margin-top: 4px;
            font-size: 11px;
        }

        .career-block-title {
            font-weight: bold;
            color: #333333;
            background-color: #f7f7f7;
            padding: 1px 4px;
            display: inline-block;
            font-size: 10px;
            border-left: 3px solid #666666;
            margin-bottom: 2px;
        }

        .skill-text-list {
            color: #0d9488;
            font-weight: bold;
            word-wrap: break-word;
            word-break: break-all;
            display: block;
            line-height: 1.4;
        }
    </style>
</head>
<body>

    <div class="header">
        <h1>プロフィールシート</h1>
    </div>

    <!-- 基本情報 -->
    <div class="keep-together">
        <div class="section-title">基本情報</div>
        <table>
            <tr>
                <th>社員番号</th>
                <td>{{ $user->employee_number ?? '---' }}</td>
            </tr>
            <tr>
                <th>氏名（フリガナ）</th>
                <td>{{ $user->full_name ?? $user->name }}（{{ $user->furigana ?? '---' }}）</td>
            </tr>
            <tr>
                <th>所属部署</th>
                <td>{{ $user->department ?? '---' }}</td>
            </tr>
            <tr>
                <th>入社年月</th>
                <td>{{ $user->joined_date ?? '---' }}</td>
            </tr>
        </table>
    </div>

    <!-- ITスキル -->
    <div class="keep-together">
        <div class="section-title">ITスキル</div>
        @if(!empty($groupedSkills) && count($groupedSkills) > 0)
            <table>
                @foreach($groupedSkills as $category => $skills)
                    <tr>
                        <th style="width: 35%;">{{ $category }}</th>
                        <td style="width: 65%;">
                            @foreach($skills as $skill)
                                <span class="skill-item">
                                    {{ $skill->name ?? $skill->skill_name }} 
                                    (Lv.{{ $skill->level ?? $skill->skill_level ?? '3' }})
                                </span>
                                @if(!$loop->last), @endif
                            @endforeach
                        </td>
                    </tr>
                @endforeach
            </table>
        @else
            <p style="font-size: 11px; padding-left: 10px; color: #666;">ITスキルの登録なし</p>
        @endif
    </div>

    <!-- 保有資格 -->
    <div class="keep-together">
        <div class="section-title">資格・免許</div>
        @if(isset($qualifications) && count($qualifications) > 0)
            <table>
                <thead>
                    <tr>
                        <th style="width: 30%;">取得年月</th>
                        <th style="width: 70%;">資格名称</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach($qualifications as $qualification)
                        <tr>
                            <td>
                                @if(!empty($qualification->acquired_at))
                                    {{ is_string($qualification->acquired_at) ? substr($qualification->acquired_at, 0, 7) : $qualification->acquired_at }}
                                @elseif(!empty($qualification->issued_at))
                                    {{ is_string($qualification->issued_at) ? substr($qualification->issued_at, 0, 7) : $qualification->issued_at }}
                                @elseif(!empty($qualification->updated_at))
                                    {{ $qualification->updated_at?->format('Y-m') }}
                                @else
                                    ---
                                @endif
                            </td>
                            <td>{{ $qualification->name ?? $qualification->qualification_name ?? $qualification->title }}</td>
                        </tr>
                    @endforeach
                </tbody>
            </table>
        @else
            <p style="font-size: 11px; padding-left: 10px; color: #666;">特になし</p>
        @endif
    </div>

    <!-- 職務経歴 -->
    <!-- 💡 必ず新しいページから開始させ、見出しとデータの泣き別れを完全に防ぎます -->
    <div class="page-break-before-title">職務経歴</div>
    @if($careers && count($careers) > 0)
        <table>
            <thead>
                <tr>
                    <th style="width: 25%;">期間</th>
                    <th style="width: 75%;">業務内容・プロジェクト概要</th>
                </tr>
            </thead>
            <tbody>
                @foreach($careers as $career)
                    <!-- 各案件データ自体も途中で千切れないように保護 -->
                    <tr page-break-inside="avoid" style="page-break-inside: avoid !important;">
                        <td style="vertical-align: top; font-weight: bold; color: #0056b3;">
                            {{ $career->start_at }} 〜 <br>{{ $career->end_at ?? '現在' }}
                        </td>
                        <td style="vertical-align: top;">
                            <strong style="font-size: 12px;">{{ $career->project_name }}</strong>
                            
                            <div class="career-meta">
                                役割・担当フェーズ: {{ $career->phase_role ?? '未設定' }}
                            </div>

                            @if(!empty($career->work_items) && count($career->work_items) > 0)
                                <div class="career-block">
                                    <div class="career-block-title">【対応内容・作業項目】</div><br>
                                    • {{ implode(', ', $career->work_items) }}
                                </div>
                            @endif

                            @if(!empty($career->skills) && count($career->skills) > 0)
                                <div class="career-block" style="margin-top: 6px;">
                                    <div class="career-block-title">【使用ツール・開発環境】</div><br>
                                    <div class="skill-text-list">{{ implode(', ', $career->skills) }}</div>
                                </div>
                            @endif
                        </td>
                    </tr>
                @endforeach
            </tbody>
        </table>
    @else
        <p style="font-size: 11px; padding-left: 10px; color: #666;">登録なし</p>
    @endif

</body>
</html>