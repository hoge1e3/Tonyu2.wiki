use strict;
use Encode qw(encode decode);
sub mod {
    my $f=shift;
    my @r=stat($f);
    return $r[9];
}
sub cont {
    my $f=shift;
    open IN ,$f;
    my @r=<IN>;
    close IN;
    my $r=join "",@r;
    decode("utf-8",$r);
}
my %titles;
sub addTitle {
    my ($name,$title,$by)=@_;
    unless ($titles{$name}) {
        $titles{$name}={};
    }
    my $t=$titles{$name};
    $t->{$title}+=$by;
    #&out("$name $title $t->{$title}\n");
}
sub out {
    print encode("Shift_JIS", $_[0]);
}
my %fwdlink;
my %backlink;
sub pick {
    my ($f,$t)=@_;
    $t=~s/#.*//;
    #my $capf=$name2title{$f};
    #&addTitle($t,$cap,1);
    #&out("$f -> [$cap]($t)\n");
    $fwdlink{$f}=$fwdlink{$f} || {};
    $fwdlink{$f}->{$t}=1;
    $backlink{$t}=$backlink{$t} || {};
    $backlink{$t}->{$f}=1;
}
my %name2title;
sub title {
    my ($name,$title)=@_;
    #&addTitle($name,$title,20);
    $name2title{$name}=$title;
    if ($name eq $title) {
        #&out("$name\n");

    } else {
        #&out("$title (filename=$name.md)\n");

    }
}
my @mds=glob("*.md");
my @htmls=();
for my $md (@mds) {
    my $c=&cont($md);
    my $name=$md;
    $name=~s/\.md$//;
    $name=decode("Shift_JIS",$name);
    $c =~s/\n# +(.*)\n/&title($name, $1)/e;
    $c =~ s/\[([^\]]*)]\(([^\)]*)\)/&pick($name,$2)/ge;
}
$name2title{"Home"}="Home";
for my $md (@mds) {
    my $c=&cont($md);
    my $name=$md;
    $name=~s/\.md$//;
    $name=decode("Shift_JIS",$name);
    my $bls=0;
    my $addblH=1;
    $addblH=0 if ($c=~/# Backlink/);
    for my $n (keys %{$backlink{$name}}) {
        if (!$fwdlink{$name}->{$n}) {
            my $ca=$name2title{$n};
            &out("add new link  $name -> [$ca]($n)\n");
            if ($bls==0 && $addblH) { $c.="\n# Backlink\n\n";}
            $bls++;
            $c.="- [$ca]($n)\n";
        }
    }
    if ($bls) {
        open OUT, ">", "$md";
        print OUT encode("UTF-8",$c);
        close OUT;
    }
}

exit;
my %exc=("←前へ","次へ→","参考","使用例","実例" );
for my $n (keys %titles) {
    my $c=0;
    my $t=$titles{$n};
    my @ts=();
    for my $te (keys %{$t}) {
        next if ($exc{$te});
        my $cnt=$t->{$te};
        push @ts,"$te($cnt)";
    }
    if (@ts>1) {
        &out( "$n - ".join(", ",@ts)."\n" );
    }
}

#exit;
