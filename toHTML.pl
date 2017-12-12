
@mds=glob("*.md");
for $md (@mds) {
    $html=$md;
    $html=~s/\.md$/.html/;
    $html="html/$html";
    system "markdown \"$md\" > \"$html\" \n";
    $c++;
    #last if ($c>10);
}

#exit;

@htmls=glob("html/*.html");
for $html (@htmls) {
    @buf=();
    open IN,$html;
    push @buf,$_ while(<IN>);
    close IN;
    $con=join "",@buf;
    $con=~s/&lt;!--/<!--/g;
    $con=~s/--&gt;/-->/g;
    open OUT,">$html";
    print OUT <<"EOF";
<html><body class="markdown-body">
<meta http-equiv="content-type" content="text/html; charset=utf-8"/>
<link rel="stylesheet" href="css/style.css"/>
<script src="js/jquery-1.10.1.js"></script>
<script src="js/doc.js"></script>
EOF
    print OUT $con;
    print OUT <<"EOF";
</body></html>
EOF
}
