use strict;
sub mod {
    my $f=shift;
    my @r=stat($f);
    return $r[9];
}

my @mds=glob("*.md");
my @htmls=();
for my $md (@mds) {
    my $html=$md;
    $html=~s/\.md$/.html/;
    $html="html/$html";
    my $mdm=&mod($md);
    my $htmlm=&mod($html);
    #print "$md($mdm) $html($htmlm)\n";
    if ($mdm>$htmlm) {
        my $cmd="markdown \"$md\" > \"$html\" \n";
        print $cmd;
        system $cmd;
        push @htmls,$html;
    }
    #$c++;
    #last if ($c>10);
}

#exit;

#@htmls=glob("html/*.html");
for my $html (@htmls) {
    print "process $html\n";
    my @buf=();
    open IN,$html;
    push @buf,$_ while(<IN>);
    close IN;
    my $con=join "",@buf;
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
